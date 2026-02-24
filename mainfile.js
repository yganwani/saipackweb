<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Saipack® — Order Portal</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<style>
:root {
  --bg:#f7f5f0;--white:#ffffff;--dark:#1a1a1a;--mid:#4a4a4a;--light:#8a8a8a;
  --border:#e0dbd2;--accent:#2d5a8e;--accent2:#e8562a;--gold:#c9a84c;--green:#2d7a4a;
}
*{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--dark);min-height:100vh;}
nav{position:sticky;top:0;z-index:1000;background:var(--white);border-bottom:1px solid var(--border);padding:0 40px;display:flex;align-items:center;justify-content:space-between;height:68px;box-shadow:0 2px 20px rgba(0,0,0,.06);}
.nav-logo{font-family:'Playfair Display',serif;font-size:26px;font-weight:900;background:linear-gradient(135deg,#e74c3c,#3498db,#2ecc71,#9b59b6,#f39c12);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.nav-logo span{font-size:13px;-webkit-text-fill-color:var(--light);color:var(--light);font-family:'DM Sans',sans-serif;font-weight:400;margin-left:4px;}
.nav-links{display:flex;gap:8px;align-items:center;}
.nav-link{padding:8px 16px;border-radius:8px;font-size:14px;font-weight:500;color:var(--mid);cursor:pointer;transition:all .2s;border:none;background:transparent;}
.nav-link:hover{background:var(--bg);color:var(--dark);}
.nav-link.active{background:var(--dark);color:white;}
.nav-cart{position:relative;cursor:pointer;background:var(--accent);color:white;border:none;border-radius:10px;padding:10px 20px;font-size:14px;font-weight:600;display:flex;align-items:center;gap:8px;transition:all .2s;font-family:'DM Sans',sans-serif;}
.nav-cart:hover{background:#1e3f6b;transform:translateY(-1px);}
.cart-badge{background:var(--accent2);color:white;width:20px;height:20px;border-radius:50%;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;}
.page{display:none;}.page.active{display:block;}
.hero{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%);color:white;padding:100px 60px 80px;position:relative;overflow:hidden;}
.hero::before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");}
.hero-inner{max-width:1100px;margin:0 auto;position:relative;}
.hero-badge{display:inline-block;background:rgba(201,168,76,.2);border:1px solid rgba(201,168,76,.4);color:var(--gold);padding:6px 16px;border-radius:20px;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;margin-bottom:24px;}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(40px,5vw,72px);font-weight:900;line-height:1.1;margin-bottom:20px;}
.hero h1 span{color:var(--gold);}
.hero p{font-size:18px;color:rgba(255,255,255,.7);max-width:560px;line-height:1.6;margin-bottom:40px;}
.hero-cta{display:flex;gap:16px;flex-wrap:wrap;}
.btn-primary{background:var(--gold);color:var(--dark);border:none;border-radius:12px;padding:16px 32px;font-size:15px;font-weight:700;cursor:pointer;transition:all .25s;font-family:'DM Sans',sans-serif;}
.btn-primary:hover{background:#e8c05a;transform:translateY(-2px);box-shadow:0 8px 30px rgba(201,168,76,.4);}
.btn-ghost{background:rgba(255,255,255,.1);color:white;border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:16px 32px;font-size:15px;font-weight:600;cursor:pointer;transition:all .25s;font-family:'DM Sans',sans-serif;}
.btn-ghost:hover{background:rgba(255,255,255,.18);}
.hero-stats{display:flex;gap:48px;margin-top:64px;padding-top:40px;border-top:1px solid rgba(255,255,255,.1);flex-wrap:wrap;}
.stat-num{font-family:'Playfair Display',serif;font-size:36px;font-weight:900;color:var(--gold);}
.stat-label{font-size:13px;color:rgba(255,255,255,.5);margin-top:4px;text-transform:uppercase;letter-spacing:1px;}
.features-strip{background:var(--white);border-bottom:1px solid var(--border);padding:0 60px;}
.features-inner{max-width:1100px;margin:0 auto;display:flex;justify-content:space-between;flex-wrap:wrap;}
.feature-item{display:flex;align-items:center;gap:12px;padding:20px 0;font-size:13px;font-weight:500;color:var(--mid);}
.feature-icon{font-size:20px;}
.section{padding:80px 60px;max-width:1200px;margin:0 auto;}
.section-title{font-family:'Playfair Display',serif;font-size:38px;font-weight:900;margin-bottom:8px;}
.section-sub{color:var(--light);font-size:15px;margin-bottom:48px;}
.cat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;margin-top:40px;}
.cat-card{background:var(--white);border-radius:16px;border:1px solid var(--border);overflow:hidden;cursor:pointer;transition:all .25s;box-shadow:0 2px 12px rgba(0,0,0,.04);}
.cat-card:hover{transform:translateY(-4px);box-shadow:0 12px 40px rgba(0,0,0,.1);border-color:var(--accent);}
.cat-thumb{height:160px;display:flex;align-items:center;justify-content:center;font-size:64px;}
.cat-body{padding:20px;}
.cat-name{font-size:17px;font-weight:700;margin-bottom:6px;}
.cat-desc{font-size:13px;color:var(--light);line-height:1.5;margin-bottom:16px;}
.cat-btn{background:var(--dark);color:white;border:none;border-radius:8px;padding:10px 20px;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;width:100%;}
.cat-btn:hover{background:var(--accent);}
.products-header{background:var(--white);border-bottom:1px solid var(--border);padding:32px 60px;}
.products-header h2{font-family:'Playfair Display',serif;font-size:32px;font-weight:900;}
.products-header p{color:var(--light);margin-top:6px;font-size:14px;}
.products-layout{display:flex;gap:32px;padding:40px 60px;max-width:1300px;margin:0 auto;}
.sidebar{width:240px;flex-shrink:0;}
.sidebar-section{margin-bottom:32px;}
.sidebar-title{font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--light);margin-bottom:14px;}
.filter-btn{display:block;width:100%;text-align:left;background:none;border:none;padding:9px 14px;border-radius:8px;font-size:14px;color:var(--mid);cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .15s;margin-bottom:2px;}
.filter-btn:hover{background:var(--bg);}
.filter-btn.active{background:var(--dark);color:white;font-weight:600;}
.products-grid{flex:1;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;align-content:start;}
.product-card{background:var(--white);border-radius:14px;border:1px solid var(--border);overflow:hidden;cursor:pointer;transition:all .22s;position:relative;}
.product-card:hover{transform:translateY(-3px);box-shadow:0 10px 32px rgba(0,0,0,.1);border-color:var(--accent);}
.product-thumb{height:180px;display:flex;align-items:center;justify-content:center;font-size:56px;position:relative;}
.product-badge{position:absolute;top:12px;left:12px;background:var(--accent2);color:white;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;text-transform:uppercase;letter-spacing:.5px;}
.product-body{padding:16px;}
.product-name{font-size:15px;font-weight:700;margin-bottom:4px;}
.product-desc{font-size:12px;color:var(--light);line-height:1.5;margin-bottom:12px;}
.product-meta{display:flex;align-items:center;justify-content:space-between;}
.product-price{font-size:18px;font-weight:800;color:var(--accent);}
.product-unit{font-size:11px;color:var(--light);}
.add-btn{background:var(--dark);color:white;border:none;border-radius:8px;padding:8px 16px;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;}
.add-btn:hover{background:var(--accent);}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2000;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .25s;}
.modal-overlay.open{opacity:1;pointer-events:all;}
.modal{background:var(--white);border-radius:20px;max-width:680px;width:95%;max-height:90vh;overflow-y:auto;padding:40px;position:relative;transform:translateY(20px);transition:transform .25s;}
.modal-overlay.open .modal{transform:translateY(0);}
.modal-close{position:absolute;top:20px;right:20px;background:var(--bg);border:none;border-radius:50%;width:36px;height:36px;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;}
.modal-close:hover{background:var(--border);}
.modal-thumb{font-size:80px;text-align:center;padding:30px;border-radius:16px;margin-bottom:24px;}
.modal-name{font-family:'Playfair Display',serif;font-size:28px;font-weight:900;margin-bottom:8px;}
.modal-price{font-size:24px;font-weight:800;color:var(--accent);margin-bottom:16px;}
.modal-desc{font-size:15px;color:var(--mid);line-height:1.7;margin-bottom:28px;}
.options-section{margin-bottom:24px;}
.options-label{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--light);margin-bottom:10px;}
.options-row{display:flex;gap:10px;flex-wrap:wrap;}
.option-chip{padding:8px 16px;border-radius:8px;border:1.5px solid var(--border);background:var(--white);font-size:13px;font-weight:500;cursor:pointer;transition:all .15s;font-family:'DM Sans',sans-serif;}
.option-chip:hover{border-color:var(--accent);}
.option-chip.selected{border-color:var(--accent);background:var(--accent);color:white;}
.qty-row{display:flex;align-items:center;gap:16px;margin-bottom:24px;}
.qty-label{font-size:14px;font-weight:600;}
.qty-ctrl{display:flex;align-items:center;gap:12px;}
.qty-btn{width:36px;height:36px;border-radius:8px;border:1.5px solid var(--border);background:var(--white);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-weight:700;}
.qty-btn:hover{border-color:var(--accent);color:var(--accent);}
.qty-num{font-size:18px;font-weight:700;min-width:32px;text-align:center;}
.special-req{width:100%;padding:12px 16px;border-radius:10px;border:1.5px solid var(--border);font-family:'DM Sans',sans-serif;font-size:14px;resize:vertical;min-height:80px;margin-bottom:24px;outline:none;transition:border-color .2s;}
.special-req:focus{border-color:var(--accent);}
.modal-add-btn{width:100%;background:var(--dark);color:white;border:none;border-radius:12px;padding:16px;font-size:16px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;}
.modal-add-btn:hover{background:var(--accent);transform:translateY(-1px);}
.cart-layout{display:flex;gap:32px;padding:40px 60px;max-width:1200px;margin:0 auto;align-items:flex-start;}
.cart-items{flex:1;}
.cart-item{background:var(--white);border-radius:14px;border:1px solid var(--border);padding:20px 24px;display:flex;align-items:center;gap:20px;margin-bottom:14px;}
.cart-item-icon{font-size:40px;width:60px;text-align:center;flex-shrink:0;}
.cart-item-info{flex:1;}
.cart-item-name{font-size:15px;font-weight:700;}
.cart-item-opts{font-size:12px;color:var(--light);margin-top:3px;}
.cart-item-req{font-size:12px;color:var(--mid);margin-top:4px;font-style:italic;}
.cart-qty-ctrl{display:flex;align-items:center;gap:10px;margin-top:8px;}
.cart-qty-btn{width:28px;height:28px;border-radius:6px;border:1.5px solid var(--border);background:var(--white);font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-weight:700;}
.cart-qty-btn:hover{border-color:var(--accent);}
.remove-btn{background:none;border:none;color:var(--light);cursor:pointer;font-size:18px;padding:4px;transition:color .15s;}
.remove-btn:hover{color:var(--accent2);}
.empty-cart{text-align:center;padding:80px 40px;color:var(--light);}
.empty-cart .empty-icon{font-size:64px;margin-bottom:20px;}
.empty-cart h3{font-size:22px;font-weight:700;margin-bottom:10px;color:var(--dark);}
.order-summary{width:340px;flex-shrink:0;background:var(--white);border-radius:16px;border:1px solid var(--border);padding:28px;position:sticky;top:90px;}
.summary-title{font-family:'Playfair Display',serif;font-size:22px;font-weight:900;margin-bottom:24px;}
.summary-row{display:flex;justify-content:space-between;margin-bottom:14px;font-size:14px;}
.summary-row.total{font-size:18px;font-weight:800;padding-top:14px;border-top:2px solid var(--border);margin-top:4px;}
.summary-label{color:var(--mid);}
.summary-value{font-weight:600;}
.form-title{font-family:'Playfair Display',serif;font-size:22px;font-weight:900;margin-bottom:24px;}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
.form-group{display:flex;flex-direction:column;}
.form-group.full{grid-column:1/-1;}
.form-label{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--light);margin-bottom:6px;}
.form-input{padding:12px 14px;border-radius:10px;border:1.5px solid var(--border);font-family:'DM Sans',sans-serif;font-size:14px;outline:none;transition:border-color .2s;}
.form-input:focus{border-color:var(--accent);}
.checkout-btn{width:100%;background:var(--green);color:white;border:none;border-radius:12px;padding:18px;font-size:16px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;margin-top:16px;}
.checkout-btn:hover{background:#1e5c34;transform:translateY(-1px);}
.qr-page{padding:60px;text-align:center;}
.qr-success-icon{font-size:80px;margin-bottom:24px;}
.qr-title{font-family:'Playfair Display',serif;font-size:42px;font-weight:900;margin-bottom:12px;color:var(--green);}
.qr-subtitle{font-size:17px;color:var(--mid);max-width:500px;margin:0 auto 48px;line-height:1.6;}
.qr-card{background:var(--white);border-radius:24px;border:2px solid var(--border);padding:48px;max-width:500px;margin:0 auto 40px;box-shadow:0 20px 60px rgba(0,0,0,.08);}
.qr-order-num{font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--light);margin-bottom:8px;}
.qr-order-id{font-family:'Playfair Display',serif;font-size:28px;font-weight:900;margin-bottom:32px;color:var(--dark);}
#qrcode{display:flex;justify-content:center;margin-bottom:32px;}
#qrcode canvas,#qrcode img{border-radius:12px;border:6px solid var(--bg);}
.qr-instruction{background:var(--bg);border-radius:12px;padding:16px 20px;font-size:14px;color:var(--mid);line-height:1.6;text-align:left;}
.qr-instruction strong{color:var(--dark);}
.order-summary-card{background:var(--white);border-radius:16px;border:1px solid var(--border);padding:28px;max-width:500px;margin:0 auto 32px;text-align:left;}
.order-summary-card h3{font-size:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--light);margin-bottom:16px;}
.order-line{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--bg);font-size:14px;}
.order-line:last-child{border:none;font-weight:800;font-size:16px;color:var(--accent);}
.new-order-btn{background:var(--dark);color:white;border:none;border-radius:12px;padding:16px 40px;font-size:15px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;}
.new-order-btn:hover{background:var(--accent);}
.orders-page{padding:48px 60px;max-width:1000px;margin:0 auto;}
.orders-title{font-family:'Playfair Display',serif;font-size:36px;font-weight:900;margin-bottom:8px;}
.orders-sub{color:var(--light);font-size:14px;margin-bottom:36px;}
.order-card{background:var(--white);border-radius:14px;border:1px solid var(--border);padding:24px 28px;margin-bottom:16px;cursor:pointer;transition:all .2s;}
.order-card:hover{box-shadow:0 6px 24px rgba(0,0,0,.08);border-color:var(--accent);}
.order-card-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;}
.order-card-id{font-size:16px;font-weight:800;}
.order-card-date{font-size:12px;color:var(--light);margin-top:3px;}
.order-status{padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;}
.status-pending{background:#fff3cd;color:#856404;}
.about-page{padding:60px;max-width:1000px;margin:0 auto;}
.about-hero{background:linear-gradient(135deg,#1a1a2e,#16213e);color:white;border-radius:20px;padding:60px;margin-bottom:48px;}
.about-hero h1{font-family:'Playfair Display',serif;font-size:44px;font-weight:900;margin-bottom:16px;}
.about-hero p{font-size:16px;color:rgba(255,255,255,.7);line-height:1.7;max-width:600px;}
.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:40px;}
.info-card{background:var(--white);border-radius:14px;border:1px solid var(--border);padding:24px;}
.info-card h3{font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--light);margin-bottom:12px;}
.info-card p{font-size:15px;color:var(--mid);line-height:1.6;}
.info-card .big{font-family:'Playfair Display',serif;font-size:28px;font-weight:900;color:var(--dark);}
.toast{position:fixed;bottom:30px;right:30px;z-index:9999;background:var(--dark);color:white;padding:14px 22px;border-radius:12px;font-size:14px;font-weight:600;transform:translateY(100px);opacity:0;transition:all .3s;display:flex;align-items:center;gap:10px;}
.toast.show{transform:translateY(0);opacity:1;}
@media(max-width:768px){
  nav{padding:0 20px;}.nav-links{display:none;}
  .hero{padding:60px 24px;}.section{padding:48px 24px;}
  .products-layout{flex-direction:column;padding:24px;}.sidebar{width:100%;}
  .cart-layout{flex-direction:column;padding:24px;}.order-summary{width:100%;position:static;}
  .qr-page{padding:40px 24px;}.orders-page{padding:32px 24px;}
  .about-page{padding:32px 24px;}.form-grid{grid-template-columns:1fr;}.info-grid{grid-template-columns:1fr;}
}
</style>
</head>
<body>
<nav>
  <div class="nav-logo">Saipack<span>® Portal</span></div>
  <div class="nav-links">
    <button class="nav-link active" onclick="showPage('home')">Home</button>
    <button class="nav-link" onclick="showPage('products')">Products</button>
    <button class="nav-link" onclick="showPage('orders')">My Orders</button>
    <button class="nav-link" onclick="showPage('about')">About</button>
  </div>
  <button class="nav-cart" onclick="showPage('cart')">
    🛒 Cart <span class="cart-badge" id="cartBadge">0</span>
  </button>
</nav>
<div class="toast" id="toast"></div>

<!-- HOME -->
<div class="page active" id="page-home">
  <div class="hero">
    <div class="hero-inner">
      <div class="hero-badge">Est. 1993 · Ulhasnagar, Mumbai</div>
      <h1>Premium Packaging<br>& <span>Print Solutions</span></h1>
      <p>From table mats to medical packaging — order custom products directly from Saipack. Pick up in-store with your QR code.</p>
      <div class="hero-cta">
        <button class="btn-primary" onclick="showPage('products')">Browse Products →</button>
        <button class="btn-ghost" onclick="showPage('about')">About Saipack</button>
      </div>
      <div class="hero-stats">
        <div><div class="stat-num">30+</div><div class="stat-label">Years Est.</div></div>
        <div><div class="stat-num">500+</div><div class="stat-label">Happy Clients</div></div>
        <div><div class="stat-num">8+</div><div class="stat-label">Categories</div></div>
        <div><div class="stat-num">QR</div><div class="stat-label">Instant Pickup</div></div>
      </div>
    </div>
  </div>
  <div class="features-strip">
    <div class="features-inner">
      <div class="feature-item"><span class="feature-icon">🏭</span> Direct Manufacturer</div>
      <div class="feature-item"><span class="feature-icon">🎨</span> Custom Print & Design</div>
      <div class="feature-item"><span class="feature-icon">📦</span> Bulk Orders Welcome</div>
      <div class="feature-item"><span class="feature-icon">📱</span> QR Code Pickup</div>
      <div class="feature-item"><span class="feature-icon">⚡</span> Fast Turnaround</div>
    </div>
  </div>
  <div class="section">
    <div class="section-title">Our Categories</div>
    <div class="section-sub">Tap a category to explore and place an order</div>
    <div class="cat-grid">
      <div class="cat-card" onclick="filterAndShow('mats')">
        <div class="cat-thumb" style="background:linear-gradient(135deg,#667eea,#764ba2)">🍽️</div>
        <div class="cat-body"><div class="cat-name">Table & Place Mats</div><div class="cat-desc">Paper table mats, post mats, restaurant-grade place mats. Custom sizes and print.</div><button class="cat-btn">Order Mats →</button></div>
      </div>
      <div class="cat-card" onclick="filterAndShow('car')">
        <div class="cat-thumb" style="background:linear-gradient(135deg,#f7971e,#ffd200)">🚗</div>
        <div class="cat-body"><div class="cat-name">Car Mats (Paper)</div><div class="cat-desc">Disposable paper car mats for garages, dealers and service centres. Bulk available.</div><button class="cat-btn">Order Car Mats →</button></div>
      </div>
      <div class="cat-card" onclick="filterAndShow('packaging')">
        <div class="cat-thumb" style="background:linear-gradient(135deg,#f093fb,#f5576c)">📦</div>
        <div class="cat-body"><div class="cat-name">Custom Packaging</div><div class="cat-desc">Medical, fashion and confectionery packaging. Corrugated boxes, cartons, labels.</div><button class="cat-btn">Order Packaging →</button></div>
      </div>
      <div class="cat-card" onclick="filterAndShow('amazon')">
        <div class="cat-thumb" style="background:linear-gradient(135deg,#4facfe,#00f2fe)">🛒</div>
        <div class="cat-body"><div class="cat-name">Amazon Seller Supplies</div><div class="cat-desc">Shipping boxes, poly mailers, bubble wrap, tape — everything Amazon sellers need.</div><button class="cat-btn">Order Supplies →</button></div>
      </div>
    </div>
  </div>
</div>

<!-- PRODUCTS -->
<div class="page" id="page-products">
  <div class="products-header"><h2>All Products</h2><p>Select a product to customise and add to your order</p></div>
  <div class="products-layout">
    <div class="sidebar">
      <div class="sidebar-section">
        <div class="sidebar-title">Category</div>
        <button class="filter-btn active" onclick="setFilter('all',this)">All Products</button>
        <button class="filter-btn" onclick="setFilter('mats',this)">🍽️ Table Mats</button>
        <button class="filter-btn" onclick="setFilter('car',this)">🚗 Car Mats</button>
        <button class="filter-btn" onclick="setFilter('packaging',this)">📦 Packaging</button>
        <button class="filter-btn" onclick="setFilter('amazon',this)">🛒 Amazon Supplies</button>
      </div>
      <div class="sidebar-section">
        <div class="sidebar-title">Quick Help</div>
        <div style="font-size:13px;color:var(--light);line-height:1.7">Need a custom size or bulk quote?<br>📍 Ulhasnagar No 4,<br>VTC Ground Road, Thane</div>
      </div>
    </div>
    <div class="products-grid" id="productsGrid"></div>
  </div>
</div>

<!-- CART -->
<div class="page" id="page-cart">
  <div class="products-header"><h2>Your Order</h2><p>Review items and complete your order</p></div>
  <div class="cart-layout">
    <div class="cart-items" id="cartItems"></div>
    <div class="order-summary" id="orderSummaryBox"></div>
  </div>
</div>

<!-- QR -->
<div class="page" id="page-qr">
  <div class="qr-page">
    <div class="qr-success-icon">🎉</div>
    <div class="qr-title">Order Placed!</div>
    <div class="qr-subtitle">Your order is saved. Show this QR at Saipack and they'll pull up your full order for payment processing.</div>
    <div class="qr-card">
      <div class="qr-order-num">Order Reference</div>
      <div class="qr-order-id" id="qrOrderId"></div>
      <div id="qrcode"></div>
      <div class="qr-instruction">
        <strong>📍 Bring this QR to:</strong><br>
        Saipack, VTC Ground Road, Near Samrat Factory,<br>
        Opposite Dalson Biscuit Factory,<br>
        Ulhasnagar No 4, Thane, Mumbai<br><br>
        <strong>🕐 Open:</strong> 09:00 – 21:00 daily
      </div>
    </div>
    <div class="order-summary-card" id="qrOrderSummary"></div>
    <button class="new-order-btn" onclick="showPage('home')">Place Another Order</button>
  </div>
</div>

<!-- ORDERS -->
<div class="page" id="page-orders">
  <div class="orders-page">
    <div class="orders-title">Order History</div>
    <div class="orders-sub">All orders placed through this device</div>
    <div id="ordersList"></div>
  </div>
</div>

<!-- ABOUT -->
<div class="page" id="page-about">
  <div class="about-page">
    <div class="about-hero">
      <h1>About Saipack®</h1>
      <p>One of Mumbai's leading corrugated box manufacturers and printing service providers. Serving businesses across Thane and Mumbai since 1993 with quality packaging, printing and mat solutions.</p>
    </div>
    <div class="info-grid">
      <div class="info-card"><h3>Established</h3><div class="big">1993</div><p>Over 30 years serving Thane, Mumbai and beyond</p></div>
      <div class="info-card"><h3>Location</h3><div class="big" style="font-size:18px;margin-bottom:8px">Ulhasnagar No 4</div><p>VTC Ground Road, Near Samrat Factory, Opposite Dalson Biscuit Factory, Thane, Mumbai</p></div>
      <div class="info-card"><h3>Business Hours</h3><div class="big" style="font-size:22px">09:00 – 21:00</div><p>Open daily. Walk in or scan your QR order code at the counter.</p></div>
      <div class="info-card"><h3>Payment Methods</h3><div class="big" style="font-size:18px;margin-bottom:8px">In-Store</div><p>Cheque, Demand Draft, Cash — payment processed at store on order pickup</p></div>
    </div>
    <div class="info-card" style="margin-bottom:24px"><h3>Services</h3><p style="margin-top:8px">Corrugated Box Manufacturers · Banner Printing · Pamphlet Printing · Digital Printing · Sweet Box Manufacturers · Screen Printing · Label Manufacturers · Carton Manufacturers · Paper Mat Production · Car Mat Printing</p></div>
    <div class="info-card"><h3>How It Works</h3><p style="margin-top:8px">1. Browse and customise your products online<br>2. Add to cart and fill in your contact details<br>3. Submit order — no payment needed online<br>4. Receive a unique QR code instantly<br>5. Visit Saipack, they scan QR, see your full order and process payment</p></div>
  </div>
</div>

<!-- MODAL -->
<div class="modal-overlay" id="modalOverlay" onclick="closeModal(event)">
  <div class="modal" id="productModal">
    <button class="modal-close" onclick="closeModalDirect()">✕</button>
    <div id="modalContent"></div>
  </div>
</div>

<script>
const PRODUCTS=[
  {id:1,cat:'mats',icon:'🍽️',name:'Paper Table Mat',badge:'Popular',bg:'linear-gradient(135deg,#667eea,#764ba2)',
   desc:'High-quality paper table mats for restaurants, hotels and catering.',
   details:'Premium 80gsm paper table mats. Available plain white or full-colour printed. Min order 500 units.',
   sizes:['A3 (Standard)','A2 (Large)','Custom Size'],quantities:['500 pcs','1000 pcs','2500 pcs','5000 pcs','Custom qty'],print:['Plain White','Single Colour','Full Colour Print']},
  {id:2,cat:'mats',icon:'📄',name:'Post Mat / Counter Mat',badge:null,bg:'linear-gradient(135deg,#a18cd1,#fbc2eb)',
   desc:'Counter and post mats for retail counters, bank desks, reception areas.',
   details:'120gsm coated paper post mats. Anti-slip base coating available. Custom dimensions on request.',
   sizes:['210x100mm','300x150mm','A4 Standard','Custom Size'],quantities:['250 pcs','500 pcs','1000 pcs','2000 pcs'],print:['Plain','Branded / Logo']},
  {id:3,cat:'car',icon:'🚗',name:'Paper Car Floor Mat',badge:'Best Seller',bg:'linear-gradient(135deg,#f7971e,#ffd200)',
   desc:'Disposable paper car mats for garages, dealerships and service centres.',
   details:'Heavy-duty 120gsm waterproof-coated paper car floor mats. Standard car size. Logo printing available.',
   sizes:['Standard Car (Universal)','SUV / Large','Custom'],quantities:['100 pcs','250 pcs','500 pcs','1000 pcs','5000 pcs'],print:['Plain White','Garage Logo Print','Dealer Branded']},
  {id:4,cat:'packaging',icon:'💊',name:'Medical Packaging Box',badge:'Specialist',bg:'linear-gradient(135deg,#43e97b,#38f9d7)',
   desc:'Sterile-grade packaging for pharmaceuticals, clinics and medical suppliers.',
   details:'Food-safe and pharma-grade materials. Tamper-evident seals, barcodes, regulatory print. MOQ 200 units.',
   sizes:['Small (strip packs)','Medium (bottle boxes)','Large (equipment)','Custom'],quantities:['200 pcs','500 pcs','1000 pcs','5000 pcs'],print:['Plain White','Branded','Full Regulatory Print']},
  {id:5,cat:'packaging',icon:'👗',name:'Fashion / Apparel Box',badge:null,bg:'linear-gradient(135deg,#f093fb,#f5576c)',
   desc:'Premium garment boxes, clothing mailers and gift packaging for fashion brands.',
   details:'Matt laminate or gloss finish. Rigid box or foldable carton. Custom inserts available. Min 100 units.',
   sizes:['Shirt Box','Dress / Saree Box','Small Gift Box','Custom'],quantities:['100 pcs','250 pcs','500 pcs','1000 pcs'],print:['Plain','Logo Print','Premium Full Colour']},
  {id:6,cat:'packaging',icon:'🍬',name:'Confectionery / Sweet Box',badge:'Festival Special',bg:'linear-gradient(135deg,#ffecd2,#fcb69f)',
   desc:'Sweet boxes, mithai packaging, chocolate boxes and gift sets.',
   details:'Food-safe board and inks. Perfect for Diwali, Eid, weddings. Window box options available.',
   sizes:['250g Box','500g Box','1kg Box','Custom'],quantities:['100 pcs','500 pcs','1000 pcs','5000 pcs'],print:['Plain Gold','Festival Design','Custom Brand']},
  {id:7,cat:'amazon',icon:'📦',name:'Amazon Shipping Box',badge:'FBA Ready',bg:'linear-gradient(135deg,#4facfe,#00f2fe)',
   desc:'Corrugated shipping boxes sized for Amazon FBA and FBM sellers.',
   details:'3-ply and 5-ply corrugated. Amazon-compliant dimensions. Bulk discounts for regular sellers.',
   sizes:['Small (25x20x10cm)','Medium (40x30x20cm)','Large (60x40x30cm)','Custom ASIN size'],quantities:['100 pcs','250 pcs','500 pcs','1000 pcs','5000 pcs'],print:['Plain Brown','Branded / Logo']},
  {id:8,cat:'amazon',icon:'🛡️',name:'Bubble Wrap Roll',badge:null,bg:'linear-gradient(135deg,#a1c4fd,#c2e9fb)',
   desc:'Anti-static and standard bubble wrap rolls for fragile item protection.',
   details:'50m, 100m and 200m rolls. Small and large bubble options. Ideal for electronics and ceramics.',
   sizes:['50m Roll (Small Bubble)','100m Roll (Standard)','200m Roll (Large Bubble)'],quantities:['5 rolls','10 rolls','25 rolls','50 rolls'],print:['N/A']},
  {id:9,cat:'amazon',icon:'🏷️',name:'Shipping Labels',badge:null,bg:'linear-gradient(135deg,#fddb92,#d1fdff)',
   desc:'A4 sticker sheets and roll labels for shipping, barcodes and product labelling.',
   details:'Self-adhesive A4 sheets or roll labels. Thermal and inkjet compatible.',
   sizes:['A4 Sheet (65 per page)','A4 Sheet (24 per page)','Roll (100x150mm)','Custom'],quantities:['100 sheets','500 sheets','1000 sheets'],print:['Blank / Plain','Custom Pre-Print']},
  {id:10,cat:'amazon',icon:'📮',name:'Poly Mailer Bags',badge:null,bg:'linear-gradient(135deg,#e0c3fc,#8ec5fc)',
   desc:'Waterproof poly mailer bags for clothing, soft goods and lightweight parcels.',
   details:'Co-ex poly mailers with self-seal strip. Tear-resistant. Custom sizes and branded printing available.',
   sizes:['Small (25x35cm)','Medium (35x45cm)','Large (45x55cm)','Custom'],quantities:['100 pcs','500 pcs','1000 pcs','5000 pcs'],print:['Plain White','Plain Grey','Custom Branded']},
];

let cart=JSON.parse(localStorage.getItem('saipack_cart')||'[]');
let orders=JSON.parse(localStorage.getItem('saipack_orders')||'[]');
let currentFilter='all',currentProduct=null,selectedSize=null,selectedQty=null,selectedPrint=null,modalQty=1;

function showPage(p){
  document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(x=>x.classList.remove('active'));
  document.getElementById('page-'+p).classList.add('active');
  const b=document.querySelector(`.nav-link[onclick="showPage('${p}')"]`);
  if(b)b.classList.add('active');
  if(p==='products')renderProducts();
  if(p==='cart')renderCart();
  if(p==='orders')renderOrders();
  window.scrollTo(0,0);
}

function filterAndShow(cat){
  currentFilter=cat;showPage('products');
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  const b=document.querySelector(`.filter-btn[onclick="setFilter('${cat}',this)"]`);
  if(b)b.classList.add('active');
}

function setFilter(cat,btn){
  currentFilter=cat;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');renderProducts();
}

function renderProducts(){
  const grid=document.getElementById('productsGrid');
  const filtered=currentFilter==='all'?PRODUCTS:PRODUCTS.filter(p=>p.cat===currentFilter);
  grid.innerHTML=filtered.map(p=>`
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="product-thumb" style="background:${p.bg}">
        <span>${p.icon}</span>
        ${p.badge?`<div class="product-badge">${p.badge}</div>`:''}
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-meta">
          <div><div class="product-price">Custom Quote</div><div class="product-unit">Min order applies</div></div>
          <button class="add-btn" onclick="event.stopPropagation();openModal(${p.id})">Customise</button>
        </div>
      </div>
    </div>`).join('');
}

function openModal(id){
  currentProduct=PRODUCTS.find(p=>p.id===id);
  selectedSize=currentProduct.sizes[0];selectedQty=currentProduct.quantities[0];
  selectedPrint=currentProduct.print[0];modalQty=1;
  renderModal();document.getElementById('modalOverlay').classList.add('open');
}

function renderModal(){
  const p=currentProduct;
  document.getElementById('modalContent').innerHTML=`
    <div class="modal-thumb" style="background:${p.bg}">${p.icon}</div>
    <div class="modal-name">${p.name}</div>
    <div class="modal-price">Custom Quote</div>
    <div class="modal-desc">${p.details}</div>
    <div class="options-section">
      <div class="options-label">Size / Format</div>
      <div class="options-row">${p.sizes.map(s=>`<button class="option-chip ${s===selectedSize?'selected':''}" onclick="selectOpt('size','${s}')">${s}</button>`).join('')}</div>
    </div>
    <div class="options-section">
      <div class="options-label">Quantity</div>
      <div class="options-row">${p.quantities.map(q=>`<button class="option-chip ${q===selectedQty?'selected':''}" onclick="selectOpt('qty','${q}')">${q}</button>`).join('')}</div>
    </div>
    ${p.print[0]!=='N/A'?`<div class="options-section">
      <div class="options-label">Print Option</div>
      <div class="options-row">${p.print.map(pr=>`<button class="option-chip ${pr===selectedPrint?'selected':''}" onclick="selectOpt('print','${pr}')">${pr}</button>`).join('')}</div>
    </div>`:''}
    <div class="qty-row">
      <div class="qty-label">Order Sets:</div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="chMQty(-1)">−</button>
        <div class="qty-num" id="mqn">${modalQty}</div>
        <button class="qty-btn" onclick="chMQty(1)">+</button>
      </div>
    </div>
    <div class="options-label" style="margin-bottom:8px">Special Requirements / Notes</div>
    <textarea class="special-req" id="specReq" placeholder="e.g. specific dimensions, artwork, logo instructions, delivery date..."></textarea>
    <button class="modal-add-btn" onclick="addToCart()">Add to Order</button>`;
}

function selectOpt(type,val){
  if(type==='size')selectedSize=val;
  if(type==='qty')selectedQty=val;
  if(type==='print')selectedPrint=val;
  const prev=document.getElementById('specReq')?.value||'';
  renderModal();
  if(document.getElementById('specReq'))document.getElementById('specReq').value=prev;
}

function chMQty(d){
  modalQty=Math.max(1,modalQty+d);
  const el=document.getElementById('mqn');if(el)el.textContent=modalQty;
}

function closeModal(e){if(e.target===document.getElementById('modalOverlay'))closeModalDirect();}
function closeModalDirect(){document.getElementById('modalOverlay').classList.remove('open');}

function addToCart(){
  const notes=document.getElementById('specReq')?.value||'';
  cart.push({id:Date.now(),productId:currentProduct.id,name:currentProduct.name,icon:currentProduct.icon,
    size:selectedSize,qty:selectedQty,print:selectedPrint,sets:modalQty,notes});
  saveCart();closeModalDirect();showToast(currentProduct.icon+' Added to order!');
}

function renderCart(){
  const ie=document.getElementById('cartItems'),se=document.getElementById('orderSummaryBox');
  if(cart.length===0){
    ie.innerHTML=`<div class="empty-cart"><div class="empty-icon">🛒</div><h3>Your cart is empty</h3><p style="margin-bottom:24px">Browse our products and add items</p><button class="btn-primary" style="color:var(--dark)" onclick="showPage('products')">Browse Products</button></div>`;
    se.innerHTML='';return;
  }
  ie.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <div class="cart-item-icon">${item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-opts">${item.size} · ${item.qty} · ${item.print}</div>
        ${item.notes?`<div class="cart-item-req">📝 ${item.notes}</div>`:''}
        <div class="cart-qty-ctrl">
          <button class="cart-qty-btn" onclick="chCS(${item.id},-1)">−</button>
          <span style="font-size:14px;font-weight:700">${item.sets} set${item.sets>1?'s':''}</span>
          <button class="cart-qty-btn" onclick="chCS(${item.id},1)">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <div style="font-size:13px;font-weight:700;color:var(--accent);text-align:right">Quote on<br>collection</div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
      </div>
    </div>`).join('');

  se.innerHTML=`
    <div class="summary-title">Order Summary</div>
    ${cart.map(i=>`<div class="summary-row"><span class="summary-label">${i.icon} ${i.name} (×${i.sets})</span><span class="summary-value">Quote</span></div>`).join('')}
    <div class="summary-row total"><span class="summary-label">Total</span><span class="summary-value">Pay in Store</span></div>
    <div style="margin-top:20px;font-size:12px;color:var(--light);margin-bottom:20px">✅ No payment required online. Pay at Saipack with your QR code.</div>
    <div class="form-title">Your Details</div>
    <div class="form-grid">
      <div class="form-group"><label class="form-label">First Name *</label><input class="form-input" id="fname" placeholder="Rajesh"></div>
      <div class="form-group"><label class="form-label">Last Name</label><input class="form-input" id="lname" placeholder="Kumar"></div>
      <div class="form-group full"><label class="form-label">Phone Number *</label><input class="form-input" id="phone" placeholder="+91 98765 43210" type="tel"></div>
      <div class="form-group full"><label class="form-label">Email (optional)</label><input class="form-input" id="email" placeholder="you@example.com" type="email"></div>
      <div class="form-group full"><label class="form-label">Company / Business Name</label><input class="form-input" id="company" placeholder="Your Business Name"></div>
      <div class="form-group full"><label class="form-label">Needed by (date)</label><input class="form-input" id="deadline" type="date"></div>
      <div class="form-group full"><label class="form-label">Order Notes</label><textarea class="special-req" id="orderNotes" placeholder="Any additional information..."></textarea></div>
    </div>
    <button class="checkout-btn" onclick="placeOrder()">📱 Generate QR Code & Place Order</button>`;
}

function chCS(id,d){const i=cart.find(x=>x.id===id);if(i){i.sets=Math.max(1,i.sets+d);saveCart();renderCart();}}
function removeFromCart(id){cart=cart.filter(i=>i.id!==id);saveCart();renderCart();}

function placeOrder(){
  const fname=document.getElementById('fname')?.value.trim();
  const phone=document.getElementById('phone')?.value.trim();
  if(!fname||!phone){showToast('⚠️ Please enter your name and phone');return;}
  const orderId='SAI-'+Date.now().toString(36).toUpperCase();
  const order={
    id:orderId,date:new Date().toISOString(),
    customer:{name:fname+' '+(document.getElementById('lname')?.value||''),phone,
      email:document.getElementById('email')?.value||'',
      company:document.getElementById('company')?.value||'',
      deadline:document.getElementById('deadline')?.value||'',
      notes:document.getElementById('orderNotes')?.value||''},
    items:[...cart],status:'pending'};
  orders.unshift(order);
  localStorage.setItem('saipack_orders',JSON.stringify(orders));
  cart=[];saveCart();showQRPage(order);
}

function showQRPage(order){
  showPage('qr');
  document.getElementById('qrOrderId').textContent=order.id;
  const qrData=JSON.stringify({
    orderId:order.id,
    customer:order.customer.name,
    phone:order.customer.phone,
    company:order.customer.company||'',
    date:new Date(order.date).toLocaleDateString('en-IN'),
    deadline:order.customer.deadline||'',
    items:order.items.map(i=>`${i.name} | Size: ${i.size} | Qty: ${i.qty} | Print: ${i.print} | Sets: ${i.sets}${i.notes?' | Notes: '+i.notes:''}`).join(' ;; '),
    orderNotes:order.customer.notes||''
  });
  document.getElementById('qrcode').innerHTML='';
  new QRCode(document.getElementById('qrcode'),{text:qrData,width:220,height:220,colorDark:'#1a1a1a',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});
  document.getElementById('qrOrderSummary').innerHTML=`
    <h3>Order Details</h3>
    <div class="order-line"><span>Customer</span><span>${order.customer.name}</span></div>
    <div class="order-line"><span>Phone</span><span>${order.customer.phone}</span></div>
    ${order.customer.company?`<div class="order-line"><span>Business</span><span>${order.customer.company}</span></div>`:''}
    ${order.customer.deadline?`<div class="order-line"><span>Needed by</span><span>${new Date(order.customer.deadline+'T00:00:00').toLocaleDateString('en-IN')}</span></div>`:''}
    ${order.items.map(i=>`<div class="order-line"><span>${i.icon} ${i.name}</span><span>${i.size} · ${i.qty} · ×${i.sets}</span></div>`).join('')}
    <div class="order-line"><span>Payment</span><span>Due at Saipack</span></div>`;
}

function renderOrders(){
  const el=document.getElementById('ordersList');
  if(orders.length===0){el.innerHTML=`<div style="text-align:center;padding:80px 40px;color:var(--light)"><div style="font-size:56px;margin-bottom:16px">📋</div><h3 style="font-size:22px;font-weight:700;margin-bottom:8px;color:var(--dark)">No orders yet</h3><p>Your placed orders will appear here</p></div>`;return;}
  el.innerHTML=orders.map(o=>`
    <div class="order-card" onclick="showQRPage(orders.find(x=>x.id==='${o.id}'))">
      <div class="order-card-top">
        <div><div class="order-card-id">${o.id}</div><div class="order-card-date">${new Date(o.date).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</div></div>
        <span class="order-status status-pending">Pending</span>
      </div>
      <div style="font-size:13px;color:var(--mid);margin-bottom:12px">${o.items.map(i=>i.icon+' '+i.name).join(' · ')}</div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div style="font-size:13px;color:var(--light)">${o.customer.name} · ${o.customer.phone}</div>
        <div style="font-size:13px;font-weight:700;color:var(--accent)">Tap for QR →</div>
      </div>
    </div>`).join('');
}

function saveCart(){
  localStorage.setItem('saipack_cart',JSON.stringify(cart));
  document.getElementById('cartBadge').textContent=cart.length;
}

function showToast(msg){
  const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2500);
}

document.getElementById('cartBadge').textContent=cart.length;
renderProducts();
</script>
</body>
</html>
