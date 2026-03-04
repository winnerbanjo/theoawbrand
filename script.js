const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const yearEl = document.querySelector('#year');
const hero = document.querySelector('.hero');
const heroBg = document.querySelector('.hero-bg');

if (yearEl) yearEl.textContent = String(new Date().getFullYear());

function onScroll() {
  if (!header) return;
  if (window.scrollY > 24) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', onScroll);
onScroll();

if (!document.body.classList.contains('home') && header) {
  header.classList.add('scrolled');
}

if (hero && heroBg) {
  const images = (hero.dataset.heroImages || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  if (images.length) {
    let idx = Math.floor(Math.random() * images.length);
    hero.style.setProperty('--hero-image', `url("${images[idx]}")`);

    if (images.length > 1) {
      setInterval(() => {
        idx = (idx + 1) % images.length;
        hero.classList.add('is-fading');
        setTimeout(() => {
          hero.style.setProperty('--hero-image', `url("${images[idx]}")`);
          hero.classList.remove('is-fading');
        }, 260);
      }, 5200);
    }
  }
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function animateCounter(el) {
  const target = Number(el.dataset.target || 0);
  const duration = 1000;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const v = Math.floor(target * (1 - Math.pow(1 - t, 3)));
    el.textContent = String(v);
    if (t < 1) requestAnimationFrame(frame);
    else {
      if (target === 20 || target === 160) el.textContent = `${target}+`;
      else if (target === 98) el.textContent = `${target}%`;
      else if (target === 13) el.textContent = `${target}m`;
      else el.textContent = String(target);
    }
  }

  requestAnimationFrame(frame);
}

const counters = document.querySelectorAll('[data-target]');
if ('IntersectionObserver' in window && counters.length) {
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.65 });
  counters.forEach((c) => obs.observe(c));
}

const slides = [...document.querySelectorAll('.event-slide')];
const dots = [...document.querySelectorAll('.slider-dots button')];
let active = 0;

function setSlide(index) {
  if (!slides.length) return;
  active = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === active));
  dots.forEach((d, i) => d.classList.toggle('active', i === active));
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => setSlide(i));
});

if (slides.length > 1) {
  setInterval(() => setSlide(active + 1), 4500);
}
setSlide(0);
