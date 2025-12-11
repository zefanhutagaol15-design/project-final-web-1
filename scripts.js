// scripts.js - skrip umum untuk semua halaman

// Mobile menu toggle: ada beberapa tombol #menuBtn di tiap halaman (desktop/hp)
document.querySelectorAll('#menuBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    const mobile = document.getElementById('mobileMenu');
    if (mobile) mobile.classList.toggle('hidden');
  });
});

// Atur tahun otomatis untuk beberapa id
const y = new Date().getFullYear();
['year','year-about','year-gal','year-calc','year-reg'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.textContent = y;
});
