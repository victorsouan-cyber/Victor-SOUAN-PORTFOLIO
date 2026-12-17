document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile
  const toggleBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  if (toggleBtn && nav) toggleBtn.addEventListener('click', () => nav.classList.toggle('open'));

  // Apparition au scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const limit = window.innerHeight * 0.9;
    reveals.forEach(el => { if (el.getBoundingClientRect().top < limit) el.classList.add('visible'); });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // Header translucide + bouton retour en haut
  const header = document.querySelector('header');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 30);
    if (backToTop) backToTop.classList.toggle('show', window.scrollY > 350);
  });
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Copie de l'adresse email
  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      navigator.clipboard.writeText(btn.getAttribute('data-copy-email')).then(() => {
        const original = btn.innerHTML;
        btn.innerHTML = '✅ Adresse copiée !';
        setTimeout(() => { btn.innerHTML = original; }, 2500);
      });
    });
  });

  // Visionneuse plein écran sur les images de preuve
  const zoomable = document.querySelectorAll('.proof-img, .sim-card img, .pcb-figure img');
  if (zoomable.length) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = '<button class="lightbox-close" aria-label="Fermer">&times;</button><img src="" alt=""><p class="lightbox-caption"></p>';
    document.body.appendChild(overlay);
    const img = overlay.querySelector('img');
    const caption = overlay.querySelector('.lightbox-caption');
    const close = () => overlay.classList.remove('open');
    zoomable.forEach(el => el.addEventListener('click', () => {
      img.src = el.src; img.alt = el.alt; caption.textContent = el.alt || '';
      overlay.classList.add('open');
    }));
    overlay.querySelector('.lightbox-close').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
});
