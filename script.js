/* ============================================================
   STUDENT PORTFOLIO – script.js
   Features: Navbar scroll, mobile menu, typewriter, skill bars,
             counter animation, AOS scroll reveal, contact form,
             back-to-top button
   ============================================================ */

/* ---------- 1. Navbar: add 'scrolled' class on scroll ---------- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Also update active nav link
  updateActiveLink();

  // Show / hide back-to-top button
  toggleBackToTop();
});

/* ---------- 2. Mobile Hamburger Menu ---------- */
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ---------- 3. Active Navigation Link on Scroll ---------- */
function updateActiveLink() {
  // All sections that have a corresponding nav link
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120; // offset

  sections.forEach(section => {
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);

    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ---------- 4. Typewriter Effect (Hero Role Text) ---------- */
const roles = [
  'Full-Stack Developer',
  'React.js Enthusiast',
  'Python Developer',
  'UI/UX Designer',
  'Open Source Contributor',
];

let roleIndex    = 0;  // current role
let charIndex    = 0;  // current character position
let isDeleting   = false;
const roleEl     = document.getElementById('role-text');

function typeWriter() {
  if (!roleEl) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    // Remove a character
    roleEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    // Add a character
    roleEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  // Typing speed: 100ms typing, 50ms deleting
  let speed = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === currentRole.length) {
    // Pause at end of word before deleting
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Move to next role
    isDeleting = false;
    roleIndex  = (roleIndex + 1) % roles.length;
    speed      = 400;
  }

  setTimeout(typeWriter, speed);
}

// Start typewriter after a short delay
setTimeout(typeWriter, 800);

/* ---------- 5. Scroll-Reveal Animations (lightweight AOS) ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Respect delay attribute if present
        const delay = entry.target.dataset.aosDelay || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));

        observer.unobserve(entry.target); // animate only once
      }
    });
  }, {
    threshold: 0.12,   // trigger when 12% of element is visible
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
}

initScrollReveal();

/* ---------- 6. Skill Bar Animation ---------- */
function animateSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill      = entry.target;
        const targetW   = fill.dataset.width || '0';

        // Small delay for stagger feel
        setTimeout(() => {
          fill.style.width = targetW + '%';
        }, 200);

        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(fill => observer.observe(fill));
}

animateSkillBars();

/* ---------- 7. Counter / Number Animation (About Stats) ---------- */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 1800; // ms
        const step   = Math.ceil(target / (duration / 16)); // ~60fps
        let current  = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current;
        }, 16);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

animateCounters();

/* ---------- 8. Contact Form Submission ---------- */
const contactForm    = document.getElementById('contact-form');
const formSuccess    = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent real submission (demo mode)

    // Basic validation
    const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
    let isValid  = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = '#ef4444';

        // Reset border after 2 seconds
        setTimeout(() => { input.style.borderColor = ''; }, 2000);
      }
    });

    if (!isValid) return;

    // Simulate sending (demo)
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled  = true;

    setTimeout(() => {
      // Show success message
      formSuccess.classList.add('show');
      contactForm.reset();

      // Reset button
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      submitBtn.disabled  = false;

      // Hide success message after 5 seconds
      setTimeout(() => {
        formSuccess.classList.remove('show');
      }, 5000);
    }, 1500);
  });
}

/* ---------- 9. Back to Top Button ---------- */
const backToTopBtn = document.getElementById('back-to-top');

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- 10. Smooth Scroll for anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');

    // Ignore plain "#" links
    if (targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---------- 11. Input field focus enhancements ---------- */
document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
  // Add focused class to parent for label animations if needed
  field.addEventListener('focus', () => {
    field.parentElement.classList.add('focused');
  });
  field.addEventListener('blur', () => {
    if (!field.value.trim()) {
      field.parentElement.classList.remove('focused');
    }
  });
});

/* ---------- 12. Navbar hide on fast scroll down (optional UX) ---------- */
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  // Only hide when user has scrolled past the hero section
  if (currentScrollY > 600) {
    if (currentScrollY > lastScrollY + 5) {
      // Scrolling DOWN – hide navbar
      navbar.style.transform = 'translateY(-100%)';
    } else if (currentScrollY < lastScrollY - 5) {
      // Scrolling UP – show navbar
      navbar.style.transform = 'translateY(0)';
    }
  } else {
    navbar.style.transform = 'translateY(0)';
  }

  lastScrollY = currentScrollY;
}, { passive: true });

/* ---------- 13. Project card tilt effect on mouse move ---------- */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;

    // Max tilt in degrees
    const maxTilt = 6;
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) *  maxTilt;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ---------- 14. Certificate cards entrance stagger ---------- */
// (handled via data-aos-delay in HTML — no extra JS needed)

/* ---------- Console greeting ---------- */
console.log('%c👋 Hey there, developer!', 'font-size:18px; color:#2563eb; font-weight:bold;');
console.log('%cCheck out Thirisha\'s portfolio source code — it\'s all clean HTML, CSS & JS!', 'color:#06b6d4;');
