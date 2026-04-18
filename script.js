/* ══════════════════════════════════════════════
   SOUL SCRIPT — MAIN JAVASCRIPT
   ══════════════════════════════════════════════ */

// ═══════════════════════════════════════════════
// ⚙️  CONFIGURATION — EDIT THESE VALUES
// ═══════════════════════════════════════════════
const CONFIG = {
  // ⚙️ Replace with your WhatsApp number (without +)
  whatsappNumber: "919847554089",

  // ⚙️ Replace with your UPI ID
  upiId: "vineethjrbusiness@oksbi",

  // ⚙️ Your brand name
  brandName: "Soul Script",

  // ⚙️ Replace with your EmailJS configuration
  emailJsServiceId: "YOUR_EMAILJS_SERVICE_ID",
  emailJsTemplateId: "YOUR_EMAILJS_TEMPLATE_ID",
  emailJsPublicKey: "YOUR_EMAILJS_PUBLIC_KEY",
};

// ═══════════════════════════════════════════════
// 🎁  PRODUCTS ARRAY — ADD / EDIT / REMOVE HERE
// ═══════════════════════════════════════════════
const products = [
  {
    id: 1,
    name: "Vishu Special Hamper",
    price: 799,
    oldPrice: 999,
    emoji: "🎂",
    image: "vishu-hamper-1.jpeg",        // ⚙️ Replace with image path e.g. "images/birthday-hamper.jpg"
    category: "Hampers",
    tag: "20% OFF",
    desc: "Celebrate the joy of Vishu with a thoughtfully curated hamper filled with love, tradition, and happiness. A perfect blend of meaningful gifts to make your Vishu truly special.",
  },
  {
    id: 2,
    name: "GlowBuddy Night Lamp Set",
    price: 400,
    oldPrice: 800,
    emoji: "💝",
    image: "glow-buddy-1.jpeg",
    category: "Couples",
    tag: "50% OFF",
    desc: "These soft, aesthetic mini lamps create a cozy vibe, making them the perfect gift for loved ones or a cute addition to your room.",
  },
  {
    id: 3,
    name: "Self-Love Wellness Kit",
    price: 649,
    oldPrice: 799,
    emoji: "🌸",
    image: "",
    category: "Wellness",
    tag: "19% OFF",
    desc: "A thoughtful collection of wellness essentials to refresh the soul.",
  },
  {
    id: 4,
    name: "New Baby Arrival Box",
    price: 899,
    oldPrice: 1099,
    emoji: "🍼",
    image: "",
    category: "Newborn",
    tag: "18% OFF",
    desc: "Gentle, premium gifts to welcome the newest little one with warmth.",
  },
  {
    id: 5,
    name: "Festive Celebration Hamper",
    price: 1249,
    oldPrice: 1599,
    emoji: "🪔",
    image: "",
    category: "Hampers",
    tag: "22% OFF",
    desc: "Bring festive joy with this richly curated celebration hamper.",
  },
  {
    id: 6,
    name: "Sweet Treats Delight Box",
    price: 549,
    oldPrice: 699,
    emoji: "🍫",
    image: "",
    category: "Sweet Treats",
    tag: "21% OFF",
    desc: "A delightful assortment of premium chocolates and artisan sweets.",
  },
  {
    id: 7,
    name: "Friendship Forever Kit",
    price: 699,
    oldPrice: 899,
    emoji: "🌻",
    image: "",
    category: "Friendship",
    tag: "22% OFF",
    desc: "Because some friendships deserve to be celebrated every single day.",
  },
  {
    id: 8,
    name: "Premium Tea Ritual Box",
    price: 849,
    oldPrice: 999,
    emoji: "🫖",
    image: "",
    category: "Wellness",
    tag: "15% OFF",
    desc: "A serene collection of premium teas, cups, and moments of calm.",
  },
];

// ═══════════════════════════════════════════════
// 🏷️  CATEGORIES
// ═══════════════════════════════════════════════
const categories = [
  { icon: "🎂", label: "Birthday" },
  { icon: "💝", label: "Anniversary" },
  { icon: "🌸", label: "Self Love" },
  { icon: "🪔", label: "Festivals" },
  { icon: "🍼", label: "Newborn" },
  { icon: "🌻", label: "Friendship" },
];

// ═══════════════════════════════════════════════
// 💬  TESTIMONIALS
// ═══════════════════════════════════════════════
const testimonials = [
  {
    stars: "★★★★★",
    text: "I ordered the Birthday Hamper for my best friend and she literally cried happy tears. The packaging was stunning and every item felt so thoughtfully chosen!",
    name: "Aishwarya R.",
    tag: "Birthday Hamper",
    avatar: "😊",
  },
  {
    stars: "★★★★★",
    text: "Soul Script turned our anniversary into something magical. The quality, the wrapping, the personal note — it was all perfect. 10 out of 10!",
    name: "Rahul & Priya M.",
    tag: "Anniversary Love Box",
    avatar: "💑",
  },
  {
    stars: "★★★★★",
    text: "Ordered the Wellness Kit for myself and it arrived like a dream wrapped in a box. I gifted it forward to a friend too. VJR Associates really knows gifting!",
    name: "Sneha K.",
    tag: "Wellness Kit",
    avatar: "🌸",
  },
];

// ═══════════════════════════════════════════════
// 🛒  CART STATE
// ═══════════════════════════════════════════════
let cart = JSON.parse(localStorage.getItem("ss_cart")) || [];

// ═══════════════════════════════════════════════
// 🚀  INIT
// ═══════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  setupConfig();
  renderCategories();
  renderProducts(products);
  renderFilterTabs();
  renderTestimonials();
  setupScrollReveal();
  setupCursor();
  setupNavbarScroll();
  setupRipple();
  updateCartUI();
});

// ─── Apply config values ────────────────────
function setupConfig() {
  document.getElementById("upiId").textContent = CONFIG.upiId;
  const waBtn = document.getElementById("waSuccessBtn");
  const waMsg = encodeURIComponent(
    `Hi ${CONFIG.brandName}! I have placed an order and completed the payment. Sharing screenshot now. 🎁`
  );
  waBtn.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${waMsg}`;

  if (CONFIG.emailJsPublicKey && window.emailjs && typeof emailjs.init === "function") {
    emailjs.init(CONFIG.emailJsPublicKey);
  }
}

// ─── Render Categories ──────────────────────
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = categories
    .map(
      (cat) => `
    <div class="category-card reveal" onclick="filterProducts('${cat.label}')">
      <div class="cat-icon">${cat.icon}</div>
      <h3>${cat.label}</h3>
    </div>`
    )
    .join("");
  // Re-observe new elements
  setTimeout(setupScrollReveal, 50);
}

// ─── Render Products ────────────────────────
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-light)">
      <p style="font-size:48px;margin-bottom:16px">🔍</p>
      <p style="font-size:18px">No gifts found in this category.</p>
    </div>`;
    return;
  }
  grid.innerHTML = list
    .map((p) => {
      const discount = p.oldPrice
        ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
        : null;
      const imgContent = p.image
        ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
        : `<div class="product-img-placeholder">${p.emoji}</div>`;

      return `
      <div class="product-card reveal" data-id="${p.id}">
        <div class="product-img-wrap">
          ${imgContent}
          ${p.tag ? `<span class="product-badge">${p.tag}</span>` : ""}
          <button class="product-wishlist" onclick="wishlistToggle(this)" title="Wishlist">♡</button>
        </div>
        <div class="product-info">
          <p class="product-category">${p.category}</p>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-price-row">
            <span class="product-price">₹${p.price.toLocaleString("en-IN")}</span>
            ${p.oldPrice ? `<span class="product-old-price">₹${p.oldPrice.toLocaleString("en-IN")}</span>` : ""}
            ${discount ? `<span class="product-discount">${discount}% off</span>` : ""}
          </div>
          <button class="btn-add-cart ripple" onclick="addToCart(${p.id}, this)">
            Add to Cart 🛍️
          </button>
        </div>
      </div>`;
    })
    .join("");
  setTimeout(setupScrollReveal, 50);
}

// ─── Render Filter Tabs ─────────────────────
function renderFilterTabs() {
  const tabs = document.getElementById("filterTabs");
  const uniqueCategories = ["All", ...new Set(products.map((p) => p.category))];
  tabs.innerHTML = uniqueCategories
    .map(
      (cat) =>
        `<button class="filter-btn ripple ${cat === "All" ? "active" : ""}" data-filter="${cat}" onclick="filterProducts('${cat}')">${cat === "All" ? "All Gifts" : cat}</button>`
    )
    .join("");
  setupRipple();
}

// ─── Filter Products ────────────────────────
function filterProducts(category) {
  // Update active state on filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === category);
  });
  // Scroll to products
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  // Filter
  const filtered =
    category === "All"
      ? products
      : products.filter((p) => p.category === category || p.name.toLowerCase().includes(category.toLowerCase()));
  renderProducts(filtered);
}

// ─── Render Testimonials ────────────────────
function renderTestimonials() {
  const grid = document.getElementById("testimonialsGrid");
  grid.innerHTML = testimonials
    .map(
      (t) => `
    <div class="testimonial-card reveal">
      <div class="testimonial-stars">${t.stars}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.avatar}</div>
        <div>
          <p class="author-name">${t.name}</p>
          <p class="author-tag">${t.tag}</p>
        </div>
      </div>
    </div>`
    )
    .join("");
  setTimeout(setupScrollReveal, 50);
}

// ═══════════════════════════════════════════════
// 🛒  CART FUNCTIONS
// ═══════════════════════════════════════════════

function addToCart(productId, btn) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((i) => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();

  // Button feedback animation
  btn.style.animation = "none";
  btn.style.pointerEvents = "none";
  
  const originalText = btn.textContent;
  btn.textContent = "✓ Added!";
  btn.classList.add("added");
  
  // Trigger animation
  setTimeout(() => {
    btn.style.animation = "cartPulse 0.6s ease";
  }, 10);
  
  setTimeout(() => {
    btn.textContent = originalText;
    btn.classList.remove("added");
    btn.style.animation = "none";
    btn.style.pointerEvents = "auto";
  }, 1600);

  showToast(`${product.name} added to cart 🛍️`);
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else {
    saveCart();
    updateCartUI();
  }
}

function saveCart() {
  localStorage.setItem("ss_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const countEl = document.getElementById("cartCount");
  countEl.textContent = totalItems;
  countEl.classList.toggle("visible", totalItems > 0);
  document.getElementById("cartHeaderCount").textContent =
    totalItems === 0 ? "empty" : `${totalItems} item${totalItems > 1 ? "s" : ""}`;
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById("cartItems");
  const emptyEl = document.getElementById("cartEmpty");
  const footerEl = document.getElementById("cartFooter");
  const totalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    emptyEl.style.display = "flex";
    footerEl.style.display = "none";
    container.innerHTML = "";
    container.appendChild(emptyEl);
    return;
  }

  emptyEl.style.display = "none";
  footerEl.style.display = "block";

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  totalEl.textContent = `₹${total.toLocaleString("en-IN")}`;

  container.innerHTML = cart
    .map((item) => {
      const imgContent = item.image
        ? `<img src="${item.image}" alt="${item.name}">`
        : item.emoji;
      return `
      <div class="cart-item">
        <div class="cart-item-img">${imgContent}</div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</p>
          <div class="cart-item-controls">
            <button class="qty-btn ripple" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-display">${item.qty}</span>
            <button class="qty-btn ripple" onclick="changeQty(${item.id}, 1)">+</button>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
          </div>
        </div>
      </div>`;
    })
    .join("");
  setupRipple();
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  const isOpen = drawer.classList.contains("open");
  drawer.classList.toggle("open", !isOpen);
  overlay.classList.toggle("open", !isOpen);
  document.body.style.overflow = isOpen ? "" : "hidden";
}

// ═══════════════════════════════════════════════
// 📄  PAGE NAVIGATION (Checkout / Success)
// ═══════════════════════════════════════════════

function goToCheckout() {
  if (cart.length === 0) return showToast("Your cart is empty 🛍️");
  toggleCart(); // close cart drawer
  openPage("checkoutPage");
  populateCheckoutSummary();
}

function openPage(id) {
  const page = document.getElementById(id);
  if (!page) return;
  page.style.display = "block";
  page.getBoundingClientRect();
  page.classList.add("open");
  document.body.style.overflow = "hidden";
  window.scrollTo(0, 0);
}

function closePage(id) {
  const page = document.getElementById(id);
  if (!page) return;
  page.classList.remove("open");
  const hidePage = () => {
    if (!page.classList.contains("open")) {
      page.style.display = "none";
    }
  };
  page.addEventListener("transitionend", hidePage, { once: true });
  if (!document.querySelector(".page-overlay.open")) {
    document.body.style.overflow = "";
  }
}

function populateCheckoutSummary() {
  const container = document.getElementById("checkoutItems");
  const subtotalEl = document.getElementById("checkoutSubtotal");
  const finalEl = document.getElementById("checkoutFinalTotal");

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  subtotalEl.textContent = `₹${total.toLocaleString("en-IN")}`;
  finalEl.textContent = `₹${total.toLocaleString("en-IN")}`;

  container.innerHTML = cart
    .map((item) => {
      const imgContent = item.image
        ? `<img src="${item.image}" alt="${item.name}">`
        : item.emoji;
      return `
      <div class="checkout-item">
        <div class="checkout-item-img">${imgContent}</div>
        <div>
          <p class="checkout-item-name">${item.name}</p>
          <p class="checkout-item-qty">Qty: ${item.qty}</p>
        </div>
        <p class="checkout-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</p>
      </div>`;
    })
    .join("");
}

function placeOrder() {
  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const address = document.getElementById("cAddress").value.trim();

  if (!name || !phone || !address) {
    showToast("⚠️ Please fill all required fields");
    return;
  }
  if (phone.replace(/\D/g, "").length < 10) {
    showToast("⚠️ Enter a valid phone number");
    return;
  }

  // Generate order ID
  const orderId = "#SS-" + String(Date.now()).slice(-4);
  document.getElementById("successOrderId").textContent = orderId;

  // Build WhatsApp message
  const email = document.getElementById("cEmail").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const itemsList = cart.map((i) => `• ${i.name} x${i.qty} — ₹${(i.price * i.qty).toLocaleString("en-IN")}`).join("\n");

  const waText = encodeURIComponent(
    `🎁 *New Order from ${CONFIG.brandName}!*\n\n` +
    `*Order ID:* ${orderId}\n` +
    `*Name:* ${name}\n` +
    `*Phone:* ${phone}\n` +
    `*Address:* ${address}\n` +
    (email ? `*Email:* ${email}\n` : "") +
    `\n*Items:*\n${itemsList}\n` +
    `\n*Total: ₹${total.toLocaleString("en-IN")}*\n` +
    (message ? `\n*Gift Message:* ${message}\n` : "") +
    `\nPayment completed via UPI. Please confirm! 🙏`
  );

  document.getElementById("waSuccessBtn").href = `https://wa.me/${CONFIG.whatsappNumber}?text=${waText}`;

  const emailData = {
    order_id: orderId,
    customer_name: name,
    customer_phone: phone,
    customer_email: email || "Not provided",
    customer_address: address,
    gift_message: message || "None",
    order_items: itemsList,
    order_total: `₹${total.toLocaleString("en-IN")}`,
    payment_method: "UPI",
    upi_id: CONFIG.upiId,
    whatsapp_number: CONFIG.whatsappNumber,
  };

  openPage("successPage");
  sendOrderEmail(emailData)
    .then(() => showToast("Order details sent by email ✉️"))
    .catch((err) => {
      console.warn("EmailJS error:", err);
      showToast("Order placed! Email not sent — check EmailJS settings.");
    });

  // Clear cart after showing success
  cart = [];
  saveCart();
  updateCartUI();
}

function sendOrderEmail(orderData) {
  if (
    !CONFIG.emailJsServiceId ||
    !CONFIG.emailJsTemplateId ||
    !CONFIG.emailJsPublicKey
  ) {
    return Promise.reject(new Error("EmailJS configuration missing."));
  }
  if (!window.emailjs || typeof emailjs.send !== "function") {
    return Promise.reject(new Error("EmailJS library not loaded."));
  }
  return emailjs.send(CONFIG.emailJsServiceId, CONFIG.emailJsTemplateId, orderData);
}

// ─── Copy UPI ID ────────────────────────────
function copyUPI() {
  navigator.clipboard
    .writeText(CONFIG.upiId)
    .then(() => showToast("UPI ID copied! 📋"))
    .catch(() => showToast("UPI: " + CONFIG.upiId));
}

// ─── Wishlist toggle ────────────────────────
function wishlistToggle(btn) {
  btn.textContent = btn.textContent === "♡" ? "♥" : "♡";
  btn.style.color = btn.textContent === "♥" ? "var(--rose-dark)" : "";
  showToast(btn.textContent === "♥" ? "Added to wishlist 💕" : "Removed from wishlist");
}

// ═══════════════════════════════════════════════
// ✨  ANIMATIONS & EFFECTS
// ═══════════════════════════════════════════════

// ─── Toast notification ─────────────────────
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

// ─── Scroll reveal ──────────────────────────
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
}

// ─── Custom cursor ──────────────────────────
function setupCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover expansion
  document.querySelectorAll("a, button, .product-card, .category-card, .filter-btn").forEach((el) => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });
}

// ─── Navbar scroll effect ────────────────────
function setupNavbarScroll() {
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  });
}

// ─── Mobile nav toggle ───────────────────────
function toggleMenu() {
  const links = document.getElementById("navLinks");
  const toggle = document.getElementById("menuToggle");
  links.classList.toggle("open");
  toggle.classList.toggle("open");
}

// Close mobile nav on link click
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
    document.getElementById("menuToggle").classList.remove("open");
  });
});

// ─── Ripple effect ──────────────────────────
function setupRipple() {
  document.querySelectorAll(".ripple:not([data-ripple])").forEach((btn) => {
    btn.setAttribute("data-ripple", "true");
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      const ripple = document.createElement("span");
      ripple.className = "ripple-effect";
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
}

// ─── Initial ripple setup ───────────────────
document.addEventListener("DOMContentLoaded", setupRipple);

// ─── Parallax on hero orbs ──────────────────
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const orbs = document.querySelectorAll(".orb");
  orbs.forEach((orb, i) => {
    const speed = 0.15 + i * 0.08;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

// ─── Re-observe after dynamic renders ───────
const domObserver = new MutationObserver(() => {
  setupRipple();
  // re-cursor listeners
  document.querySelectorAll("a, button, .product-card, .category-card").forEach((el) => {
    if (!el.dataset.cursorBound) {
      el.dataset.cursorBound = "true";
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    }
  });
});
domObserver.observe(document.body, { childList: true, subtree: true });

function handleAddToCart(button) {
  // Add animation class
  button.classList.add("added");

  // Change text
  const originalText = button.innerHTML;
  button.innerHTML = "Added! ✅";

  // Reset animation after delay
  setTimeout(() => {
    button.classList.remove("added");
    button.innerHTML = originalText;
  }, 1000);
}