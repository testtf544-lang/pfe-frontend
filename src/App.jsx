import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";


const USERS_INIT = [
  { id: 1, login: "admin", password: "admin123", role: "Administrateur", nom: "Ennahbaoui", prenom: "Mohammed", email: "admin@company.ma" },
  { id: 2, login: "houssam", password: "pass123", role: "Opérateur", nom: "Sadik", prenom: "Houssam", email: "houssam@company.ma" },
  { id: 3, login: "amine", password: "pass123", role: "Opérateur", nom: "Lahlou", prenom: "Mohamed Amine", email: "amine@company.ma" },
];

const CLIENTS_INIT = [
  { id: 1, nom: "Bennani", prenom: "Youssef", email: "youssef.bennani@email.ma", telephone: "0661234567", adresse: "12 Rue Hassan II, Casablanca", ville: "Casablanca", statut: "actif", date_creation: "2024-03-01" },
  { id: 2, nom: "El Fassi", prenom: "Fatima", email: "f.elfassi@email.ma", telephone: "0677890123", adresse: "45 Avenue Mohamed V, Rabat", ville: "Rabat", statut: "actif", date_creation: "2024-04-15" },
  { id: 3, nom: "Alami", prenom: "Karim", email: "k.alami@email.ma", telephone: "0655678901", adresse: "78 Bd Zerktouni, Marrakech", ville: "Marrakech", statut: "inactif", date_creation: "2024-02-10" },
  { id: 4, nom: "Tahiri", prenom: "Nadia", email: "n.tahiri@email.ma", telephone: "0698765432", adresse: "23 Rue Ibn Battouta, Fès", ville: "Fès", statut: "actif", date_creation: "2024-05-20" },
  { id: 5, nom: "Cherkaoui", prenom: "Omar", email: "o.cherkaoui@email.ma", telephone: "0612345678", adresse: "9 Rue de la Paix, Agadir", ville: "Agadir", statut: "actif", date_creation: "2024-06-01" },
  { id: 6, nom: "Benhaddou", prenom: "Sara", email: "s.benhaddou@email.ma", telephone: "0634567890", adresse: "55 Avenue FAR, Tanger", ville: "Tanger", statut: "actif", date_creation: "2024-01-18" },
  { id: 7, nom: "Mansouri", prenom: "Rachid", email: "r.mansouri@email.ma", telephone: "0623456789", adresse: "11 Rue Oqba, Meknès", ville: "Meknès", statut: "inactif", date_creation: "2023-12-05" },
  { id: 8, nom: "Idrissi", prenom: "Laila", email: "l.idrissi@email.ma", telephone: "0645678901", adresse: "30 Bd Anfa, Casablanca", ville: "Casablanca", statut: "actif", date_creation: "2024-07-10" },
];

const ORDERS_INIT = [
  { id: 1001, id_client: 1, date_commande: "2025-01-15", montant_total: 15200, statut: "livree", description: "Fournitures de bureau — lot A", id_utilisateur: 2 },
  { id: 1002, id_client: 2, date_commande: "2025-02-03", montant_total: 8750, statut: "en_cours", description: "Matériel informatique", id_utilisateur: 3 },
  { id: 1003, id_client: 4, date_commande: "2025-02-20", montant_total: 3200, statut: "en_attente", description: "Consommables imprimante", id_utilisateur: 2 },
  { id: 1004, id_client: 1, date_commande: "2025-03-01", montant_total: 22400, statut: "en_cours", description: "Mobilier de bureau", id_utilisateur: 3 },
  { id: 1005, id_client: 5, date_commande: "2025-03-10", montant_total: 6100, statut: "annulee", description: "Équipement réseau", id_utilisateur: 2 },
  { id: 1006, id_client: 3, date_commande: "2025-03-22", montant_total: 4800, statut: "livree", description: "Papeterie et fournitures", id_utilisateur: 3 },
  { id: 1007, id_client: 6, date_commande: "2025-04-05", montant_total: 18900, statut: "en_attente", description: "Serveurs & stockage", id_utilisateur: 2 },
  { id: 1008, id_client: 2, date_commande: "2025-04-12", montant_total: 11500, statut: "livree", description: "Accessoires ergonomiques", id_utilisateur: 3 },
  { id: 1009, id_client: 8, date_commande: "2025-04-28", montant_total: 7300, statut: "en_cours", description: "Logiciels et licences", id_utilisateur: 2 },
  { id: 1010, id_client: 4, date_commande: "2025-05-02", montant_total: 9600, statut: "en_attente", description: "Câblage structuré", id_utilisateur: 3 },
  { id: 1011, id_client: 7, date_commande: "2025-05-08", montant_total: 5400, statut: "livree", description: "Mobilier salle de réunion", id_utilisateur: 2 },
  { id: 1012, id_client: 5, date_commande: "2025-05-10", montant_total: 13700, statut: "en_cours", description: "Équipements audiovisuels", id_utilisateur: 3 },
];

const LOGS_INIT = [
  { id: 1, user: "admin", action: "Connexion au système", date: "2025-05-12 08:30:11", type: "auth" },
  { id: 2, user: "houssam", action: "Création client #8 — Idrissi Laila", date: "2025-05-10 10:14:22", type: "create" },
  { id: 3, user: "amine", action: "Mise à jour statut commande #1009 → en_cours", date: "2025-05-09 14:55:03", type: "update" },
  { id: 4, user: "houssam", action: "Nouvelle commande #1012 créée", date: "2025-05-10 11:40:18", type: "create" },
  { id: 5, user: "admin", action: "Suppression client #3 archivée", date: "2025-05-08 09:22:45", type: "delete" },
];


const S = {
  app: { display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f0f2f7", overflow: "hidden" },
  sidebar: { width: 240, background: "#1a2744", display: "flex", flexDirection: "column", flexShrink: 0 },
  sidebarLogo: { padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" },
  sidebarLogoTitle: { color: "#fff", fontWeight: 700, fontSize: 15, margin: 0, letterSpacing: 0.3 },
  sidebarLogoSub: { color: "#8899bb", fontSize: 11, margin: "3px 0 0" },
  nav: { flex: 1, padding: "12px 10px", overflowY: "auto" },
  navSection: { color: "#5a6e99", fontSize: 10, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase", padding: "12px 10px 6px", margin: 0 },
  navItem: (active) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8,
    cursor: "pointer", color: active ? "#fff" : "#8899bb", background: active ? "rgba(59,130,246,0.25)" : "transparent",
    fontWeight: active ? 600 : 400, fontSize: 13.5, marginBottom: 2,
    borderLeft: active ? "3px solid #3b82f6" : "3px solid transparent",
    transition: "all 0.15s"
  }),
  sidebarBottom: { padding: "14px 10px", borderTop: "1px solid rgba(255,255,255,0.08)" },
  userChip: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px" },
  avatar: (color) => ({ width: 34, height: 34, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13, flexShrink: 0 }),
  logoutBtn: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, cursor: "pointer", color: "#f87171", fontSize: 13, marginTop: 4 },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  topbar: { height: 58, background: "#fff", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", padding: "0 28px", gap: 12, flexShrink: 0 },
  topbarTitle: { fontWeight: 700, fontSize: 17, color: "#1e293b", flex: 1, margin: 0 },
  badge: (color, bg) => ({ display: "inline-flex", alignItems: "center", padding: "2px 10px", borderRadius: 20, fontSize: 11.5, fontWeight: 600, color, background: bg }),
  content: { flex: 1, overflowY: "auto", padding: "24px 28px" },
  card: { background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", padding: "18px 22px", marginBottom: 20 },
  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 22 },
  kpiCard: (accent) => ({ background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", padding: "18px 20px", borderTop: `4px solid ${accent}` }),
  kpiLabel: { color: "#64748b", fontSize: 12, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", margin: "0 0 8px" },
  kpiValue: { fontSize: 28, fontWeight: 700, color: "#1e293b", margin: 0 },
  kpiSub: { color: "#94a3b8", fontSize: 12, margin: "5px 0 0" },
  chartsRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 22 },
  sectionHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  sectionTitle: { fontWeight: 700, fontSize: 15, color: "#1e293b", margin: 0 },
  btn: (variant) => ({
    display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8,
    border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13.5,
    background: variant === "primary" ? "#3b82f6" : variant === "danger" ? "#ef4444" : variant === "ghost" ? "transparent" : "#f1f5f9",
    color: variant === "primary" ? "#fff" : variant === "danger" ? "#fff" : variant === "ghost" ? "#64748b" : "#374151",
  }),
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13.5 },
  th: { textAlign: "left", padding: "10px 14px", color: "#64748b", fontWeight: 600, fontSize: 12, borderBottom: "2px solid #f1f5f9", background: "#f8fafc", letterSpacing: 0.3 },
  td: { padding: "11px 14px", borderBottom: "1px solid #f1f5f9", color: "#1e293b", verticalAlign: "middle" },
  input: { width: "100%", padding: "9px 12px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 14, color: "#1e293b", outline: "none", boxSizing: "border-box", background: "#fff" },
  select: { width: "100%", padding: "9px 12px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 14, color: "#1e293b", outline: "none", background: "#fff" },
  formRow: { marginBottom: 14 },
  label: { display: "block", marginBottom: 5, fontSize: 13, fontWeight: 600, color: "#374151" },
  modalOverlay: { position: "fixed", inset: 0, background: "rgba(15,23,42,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "#fff", borderRadius: 16, width: 520, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" },
  modalHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: "1px solid #f1f5f9" },
  modalBody: { padding: "22px 24px" },
  modalFooter: { padding: "14px 24px", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "flex-end", gap: 10 },
  searchBar: { display: "flex", gap: 10, marginBottom: 16, alignItems: "center" },
  searchInput: { flex: 1, padding: "8px 14px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 14, color: "#1e293b", outline: "none" },
  filterSelect: { padding: "8px 12px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 13.5, color: "#1e293b", outline: "none", background: "#fff" },
};


const statusConfig = {
  en_attente: { label: "En attente", color: "#d97706", bg: "#fef3c7" },
  en_cours: { label: "En cours", color: "#2563eb", bg: "#dbeafe" },
  livree: { label: "Livrée", color: "#059669", bg: "#d1fae5" },
  annulee: { label: "Annulée", color: "#dc2626", bg: "#fee2e2" },
  actif: { label: "Actif", color: "#059669", bg: "#d1fae5" },
  inactif: { label: "Inactif", color: "#6b7280", bg: "#f3f4f6" },
};
const StatusBadge = ({ s }) => {
  const cfg = statusConfig[s] || { label: s, color: "#64748b", bg: "#f1f5f9" };
  return <span style={S.badge(cfg.color, cfg.bg)}>{cfg.label}</span>;
};

const avatarColors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#ef4444"];
const getAvatarColor = (str) => avatarColors[str.charCodeAt(0) % avatarColors.length];
const initials = (nom, prenom) => `${(prenom || "")[0] || ""}${(nom || "")[0] || ""}`.toUpperCase();
const fmtDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR") : "-";
const fmtMoney = (n) => `${Number(n).toLocaleString("fr-FR")} MAD`;
const genId = (arr) => Math.max(0, ...arr.map(x => x.id)) + 1;


function LoginScreen({ onLogin }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const user = USERS_INIT.find(u => u.login === login && u.password === password);
    if (user) { onLogin(user); setError(""); }
    else setError("Identifiant ou mot de passe incorrect.");
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #1a2744 0%, #243466 60%, #1e40af 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: "42px 44px", width: 400, boxShadow: "0 30px 80px rgba(0,0,0,0.3)" }}>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ width: 52, height: 52, background: "#1a2744", borderRadius: 14, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
            <span style={{ color: "#fff", fontSize: 22 }}>⚡</span>
          </div>
          <h1 style={{ fontWeight: 800, fontSize: 22, color: "#1e293b", margin: "0 0 4px" }}>SGCC</h1>
          <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>Système de Gestion des Commandes et des Clients</p>
        </div>
        <div style={S.formRow}>
          <label style={S.label}>Identifiant</label>
          <input style={S.input} value={login} onChange={e => setLogin(e.target.value)} placeholder="admin" onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        </div>
        <div style={S.formRow}>
          <label style={S.label}>Mot de passe</label>
          <input style={S.input} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        </div>
        {error && <p style={{ color: "#ef4444", fontSize: 13, margin: "0 0 12px", padding: "8px 12px", background: "#fef2f2", borderRadius: 8 }}>{error}</p>}
        <button onClick={handleSubmit} style={{ ...S.btn("primary"), width: "100%", justifyContent: "center", padding: "11px", fontSize: 14, borderRadius: 10, marginTop: 4 }}>
          Se connecter
        </button>
        <p style={{ color: "#94a3b8", fontSize: 11.5, textAlign: "center", marginTop: 18, lineHeight: 1.7 }}>
          Comptes démo: <strong>admin</strong> / admin123 &nbsp;|&nbsp; <strong>houssam</strong> / pass123
        </p>
      </div>
    </div>
  );
}


function Dashboard({ clients, orders, user }) {
  const activeClients = clients.filter(c => c.statut === "actif").length;
  const totalCA = orders.filter(o => o.statut === "livree").reduce((s, o) => s + o.montant_total, 0);
  const pending = orders.filter(o => o.statut === "en_attente").length;
  const inProgress = orders.filter(o => o.statut === "en_cours").length;

  const monthlyData = useMemo(() => {
    const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun"];
    return months.map((m, i) => ({
      mois: m,
      commandes: orders.filter(o => new Date(o.date_commande).getMonth() === i).length,
      ca: orders.filter(o => new Date(o.date_commande).getMonth() === i && o.statut === "livree").reduce((s, o) => s + o.montant_total, 0) / 1000,
    }));
  }, [orders]);

  const statusData = [
    { name: "En attente", value: orders.filter(o => o.statut === "en_attente").length, color: "#f59e0b" },
    { name: "En cours", value: orders.filter(o => o.statut === "en_cours").length, color: "#3b82f6" },
    { name: "Livrée", value: orders.filter(o => o.statut === "livree").length, color: "#10b981" },
    { name: "Annulée", value: orders.filter(o => o.statut === "annulee").length, color: "#ef4444" },
  ];

  const recentOrders = [...orders].sort((a, b) => new Date(b.date_commande) - new Date(a.date_commande)).slice(0, 5);

  return (
    <>
      <div style={S.kpiGrid}>
        {[
          { label: "Clients actifs", value: activeClients, sub: `/ ${clients.length} total`, accent: "#3b82f6" },
          { label: "Commandes totales", value: orders.length, sub: `${inProgress} en cours`, accent: "#8b5cf6" },
          { label: "CA réalisé", value: fmtMoney(totalCA), sub: "Commandes livrées", accent: "#10b981", small: true },
          { label: "En attente", value: pending, sub: "À traiter", accent: "#f59e0b" },
        ].map((k, i) => (
          <div key={i} style={S.kpiCard(k.accent)}>
            <p style={S.kpiLabel}>{k.label}</p>
            <p style={{ ...S.kpiValue, fontSize: k.small ? 20 : 28 }}>{k.value}</p>
            <p style={S.kpiSub}>{k.sub}</p>
          </div>
        ))}
      </div>

      <div style={S.chartsRow}>
        <div style={S.card}>
          <p style={{ ...S.sectionTitle, marginBottom: 16, margin: "0 0 16px" }}>Commandes par mois</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={monthlyData} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="mois" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13 }} />
              <Bar dataKey="commandes" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={S.card}>
          <p style={{ ...S.sectionTitle, margin: "0 0 16px" }}>Répartition des statuts</p>
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={statusData} cx="45%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                {statusData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
              </Pie>
              <Legend formatter={(v) => <span style={{ fontSize: 12, color: "#374151" }}>{v}</span>} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={S.card}>
        <p style={{ ...S.sectionTitle, margin: "0 0 14px" }}>Commandes récentes</p>
        <table style={S.table}>
          <thead>
            <tr>
              {["N°", "Client", "Date", "Montant", "Statut", "Description"].map(h => <th key={h} style={S.th}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {recentOrders.map(o => {
              const client = clients.find(c => c.id === o.id_client);
              return (
                <tr key={o.id}>
                  <td style={{ ...S.td, fontWeight: 700, color: "#3b82f6" }}>#{o.id}</td>
                  <td style={S.td}>{client ? `${client.prenom} ${client.nom}` : "—"}</td>
                  <td style={S.td}>{fmtDate(o.date_commande)}</td>
                  <td style={{ ...S.td, fontWeight: 600 }}>{fmtMoney(o.montant_total)}</td>
                  <td style={S.td}><StatusBadge s={o.statut} /></td>
                  <td style={{ ...S.td, color: "#64748b", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.description}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}


function Modal({ title, onClose, onSave, children }) {
  return (
    <div style={S.modalOverlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={S.modal}>
        <div style={S.modalHeader}>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#1e293b" }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: "#94a3b8", lineHeight: 1 }}>×</button>
        </div>
        <div style={S.modalBody}>{children}</div>
        {onSave && (
          <div style={S.modalFooter}>
            <button onClick={onClose} style={S.btn("ghost")}>Annuler</button>
            <button onClick={onSave} style={S.btn("primary")}>Enregistrer</button>
          </div>
        )}
      </div>
    </div>
  );
}


function ClientsPage({ clients, setClients, user }) {
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState("all");
  const [modal, setModal] = useState(null); // null | {mode: 'add'|'edit'|'view'|'delete', data: {}}
  const [form, setForm] = useState({});

  const filtered = clients.filter(c => {
    const q = search.toLowerCase();
    const match = !q || `${c.nom} ${c.prenom} ${c.email} ${c.ville}`.toLowerCase().includes(q);
    return match && (filterStatut === "all" || c.statut === filterStatut);
  });

  const openAdd = () => { setForm({ nom: "", prenom: "", email: "", telephone: "", adresse: "", ville: "", statut: "actif" }); setModal({ mode: "add" }); };
  const openEdit = (c) => { setForm({ ...c }); setModal({ mode: "edit", data: c }); };
  const openDelete = (c) => setModal({ mode: "delete", data: c });

  const saveClient = () => {
    if (!form.nom.trim() || !form.email.trim()) return alert("Nom et email obligatoires.");
    if (modal.mode === "add") {
      setClients(prev => [...prev, { ...form, id: genId(prev), date_creation: new Date().toISOString().slice(0, 10) }]);
    } else {
      setClients(prev => prev.map(c => c.id === form.id ? { ...form } : c));
    }
    setModal(null);
  };

  const deleteClient = () => {
    setClients(prev => prev.filter(c => c.id !== modal.data.id));
    setModal(null);
  };

  const FormFields = () => (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={S.formRow}><label style={S.label}>Nom *</label><input style={S.input} value={form.nom || ""} onChange={e => setForm(f => ({ ...f, nom: e.target.value }))} /></div>
        <div style={S.formRow}><label style={S.label}>Prénom</label><input style={S.input} value={form.prenom || ""} onChange={e => setForm(f => ({ ...f, prenom: e.target.value }))} /></div>
      </div>
      <div style={S.formRow}><label style={S.label}>Email *</label><input style={S.input} type="email" value={form.email || ""} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={S.formRow}><label style={S.label}>Téléphone</label><input style={S.input} value={form.telephone || ""} onChange={e => setForm(f => ({ ...f, telephone: e.target.value }))} /></div>
        <div style={S.formRow}><label style={S.label}>Ville</label><input style={S.input} value={form.ville || ""} onChange={e => setForm(f => ({ ...f, ville: e.target.value }))} /></div>
      </div>
      <div style={S.formRow}><label style={S.label}>Adresse</label><input style={S.input} value={form.adresse || ""} onChange={e => setForm(f => ({ ...f, adresse: e.target.value }))} /></div>
      <div style={S.formRow}>
        <label style={S.label}>Statut</label>
        <select style={S.select} value={form.statut || "actif"} onChange={e => setForm(f => ({ ...f, statut: e.target.value }))}>
          <option value="actif">Actif</option>
          <option value="inactif">Inactif</option>
        </select>
      </div>
    </>
  );

  return (
    <>
      <div style={S.card}>
        <div style={S.sectionHeader}>
          <p style={S.sectionTitle}>Liste des clients ({filtered.length})</p>
          <button onClick={openAdd} style={S.btn("primary")}>+ Nouveau client</button>
        </div>
        <div style={S.searchBar}>
          <input style={S.searchInput} placeholder="Rechercher par nom, email, ville…" value={search} onChange={e => setSearch(e.target.value)} />
          <select style={S.filterSelect} value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
            <option value="all">Tous les statuts</option>
            <option value="actif">Actif</option>
            <option value="inactif">Inactif</option>
          </select>
        </div>
        <table style={S.table}>
          <thead>
            <tr>{["Client", "Email", "Téléphone", "Ville", "Statut", "Créé le", "Actions"].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} style={{ transition: "background 0.1s" }}>
                <td style={S.td}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={S.avatar(getAvatarColor(c.nom))}>{initials(c.nom, c.prenom)}</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{c.prenom} {c.nom}</div>
                      <div style={{ color: "#94a3b8", fontSize: 12 }}>#{c.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ ...S.td, color: "#3b82f6" }}>{c.email}</td>
                <td style={S.td}>{c.telephone}</td>
                <td style={S.td}>{c.ville}</td>
                <td style={S.td}><StatusBadge s={c.statut} /></td>
                <td style={{ ...S.td, color: "#64748b" }}>{fmtDate(c.date_creation)}</td>
                <td style={S.td}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => openEdit(c)} style={{ ...S.btn(""), padding: "5px 10px", fontSize: 12 }} title="Modifier">✏️</button>
                    {user.role === "Administrateur" && (
                      <button onClick={() => openDelete(c)} style={{ ...S.btn(""), padding: "5px 10px", fontSize: 12, color: "#ef4444" }} title="Supprimer">🗑️</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{ ...S.td, textAlign: "center", color: "#94a3b8", padding: 30 }}>Aucun client trouvé</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {modal?.mode === "add" && <Modal title="Nouveau client" onClose={() => setModal(null)} onSave={saveClient}><FormFields /></Modal>}
      {modal?.mode === "edit" && <Modal title="Modifier le client" onClose={() => setModal(null)} onSave={saveClient}><FormFields /></Modal>}
      {modal?.mode === "delete" && (
        <Modal title="Confirmer la suppression" onClose={() => setModal(null)}>
          <p style={{ color: "#374151", marginBottom: 18 }}>Voulez-vous archiver et supprimer le client <strong>{modal.data.prenom} {modal.data.nom}</strong> ? Cette action est irréversible.</p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <button onClick={() => setModal(null)} style={S.btn("ghost")}>Annuler</button>
            <button onClick={deleteClient} style={S.btn("danger")}>Supprimer</button>
          </div>
        </Modal>
      )}
    </>
  );
}


function OrdersPage({ orders, setOrders, clients, users, user }) {
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState("all");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const filtered = orders.filter(o => {
    const client = clients.find(c => c.id === o.id_client);
    const q = search.toLowerCase();
    const match = !q || String(o.id).includes(q) || (client && `${client.nom} ${client.prenom}`.toLowerCase().includes(q)) || o.description.toLowerCase().includes(q);
    return match && (filterStatut === "all" || o.statut === filterStatut);
  }).sort((a, b) => new Date(b.date_commande) - new Date(a.date_commande));

  const openAdd = () => {
    setForm({ id_client: clients[0]?.id || "", description: "", montant_total: "", statut: "en_attente", date_commande: new Date().toISOString().slice(0, 10), id_utilisateur: user.id });
    setModal({ mode: "add" });
  };
  const openEdit = (o) => { setForm({ ...o }); setModal({ mode: "edit" }); };
  const openStatus = (o) => { setForm({ ...o }); setModal({ mode: "status" }); };
  const openDelete = (o) => setModal({ mode: "delete", data: o });

  const saveOrder = () => {
    if (!form.id_client || !form.montant_total) return alert("Client et montant obligatoires.");
    const data = { ...form, montant_total: Number(form.montant_total), id_utilisateur: user.id };
    if (modal.mode === "add") setOrders(prev => [...prev, { ...data, id: genId(prev) }]);
    else setOrders(prev => prev.map(o => o.id === form.id ? data : o));
    setModal(null);
  };

  const deleteOrder = () => { setOrders(prev => prev.filter(o => o.id !== modal.data.id)); setModal(null); };

  const OrderForm = () => (
    <>
      <div style={S.formRow}>
        <label style={S.label}>Client *</label>
        <select style={S.select} value={form.id_client} onChange={e => setForm(f => ({ ...f, id_client: Number(e.target.value) }))}>
          {clients.map(c => <option key={c.id} value={c.id}>{c.prenom} {c.nom}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={S.formRow}><label style={S.label}>Montant (MAD) *</label><input style={S.input} type="number" value={form.montant_total || ""} onChange={e => setForm(f => ({ ...f, montant_total: e.target.value }))} /></div>
        <div style={S.formRow}><label style={S.label}>Date commande</label><input style={S.input} type="date" value={form.date_commande || ""} onChange={e => setForm(f => ({ ...f, date_commande: e.target.value }))} /></div>
      </div>
      <div style={S.formRow}>
        <label style={S.label}>Description</label>
        <input style={S.input} value={form.description || ""} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
      </div>
      <div style={S.formRow}>
        <label style={S.label}>Statut</label>
        <select style={S.select} value={form.statut} onChange={e => setForm(f => ({ ...f, statut: e.target.value }))}>
          {["en_attente", "en_cours", "livree", "annulee"].map(s => <option key={s} value={s}>{statusConfig[s].label}</option>)}
        </select>
      </div>
    </>
  );

  return (
    <>
      <div style={S.card}>
        <div style={S.sectionHeader}>
          <p style={S.sectionTitle}>Commandes ({filtered.length})</p>
          <button onClick={openAdd} style={S.btn("primary")}>+ Nouvelle commande</button>
        </div>
        <div style={S.searchBar}>
          <input style={S.searchInput} placeholder="Rechercher par N°, client, description…" value={search} onChange={e => setSearch(e.target.value)} />
          <select style={S.filterSelect} value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
            <option value="all">Tous les statuts</option>
            <option value="en_attente">En attente</option>
            <option value="en_cours">En cours</option>
            <option value="livree">Livrée</option>
            <option value="annulee">Annulée</option>
          </select>
        </div>
        <table style={S.table}>
          <thead>
            <tr>{["N°", "Client", "Date", "Description", "Montant", "Statut", "Actions"].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map(o => {
              const client = clients.find(c => c.id === o.id_client);
              return (
                <tr key={o.id}>
                  <td style={{ ...S.td, fontWeight: 700, color: "#3b82f6" }}>#{o.id}</td>
                  <td style={S.td}>
                    {client ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ ...S.avatar(getAvatarColor(client.nom)), width: 28, height: 28, fontSize: 11 }}>{initials(client.nom, client.prenom)}</div>
                        {client.prenom} {client.nom}
                      </div>
                    ) : "—"}
                  </td>
                  <td style={{ ...S.td, color: "#64748b" }}>{fmtDate(o.date_commande)}</td>
                  <td style={{ ...S.td, maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#64748b" }}>{o.description}</td>
                  <td style={{ ...S.td, fontWeight: 600 }}>{fmtMoney(o.montant_total)}</td>
                  <td style={S.td}><StatusBadge s={o.statut} /></td>
                  <td style={S.td}>
                    <div style={{ display: "flex", gap: 5 }}>
                      <button onClick={() => openStatus(o)} style={{ ...S.btn(""), padding: "5px 9px", fontSize: 12 }} title="Changer statut">🔄</button>
                      <button onClick={() => openEdit(o)} style={{ ...S.btn(""), padding: "5px 9px", fontSize: 12 }} title="Modifier">✏️</button>
                      {user.role === "Administrateur" && (
                        <button onClick={() => openDelete(o)} style={{ ...S.btn(""), padding: "5px 9px", fontSize: 12, color: "#ef4444" }} title="Supprimer">🗑️</button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{ ...S.td, textAlign: "center", color: "#94a3b8", padding: 30 }}>Aucune commande trouvée</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {(modal?.mode === "add" || modal?.mode === "edit") && (
        <Modal title={modal.mode === "add" ? "Nouvelle commande" : "Modifier la commande"} onClose={() => setModal(null)} onSave={saveOrder}>
          <OrderForm />
        </Modal>
      )}
      {modal?.mode === "status" && (
        <Modal title={`Statut — Commande #${form.id}`} onClose={() => setModal(null)} onSave={() => { setOrders(prev => prev.map(o => o.id === form.id ? { ...o, statut: form.statut } : o)); setModal(null); }}>
          <div style={S.formRow}>
            <label style={S.label}>Nouveau statut</label>
            <select style={S.select} value={form.statut} onChange={e => setForm(f => ({ ...f, statut: e.target.value }))}>
              {["en_attente", "en_cours", "livree", "annulee"].map(s => <option key={s} value={s}>{statusConfig[s].label}</option>)}
            </select>
          </div>
        </Modal>
      )}
      {modal?.mode === "delete" && (
        <Modal title="Supprimer la commande" onClose={() => setModal(null)}>
          <p style={{ color: "#374151", marginBottom: 18 }}>Supprimer la commande <strong>#{modal.data.id}</strong> ? Cette action est irréversible.</p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <button onClick={() => setModal(null)} style={S.btn("ghost")}>Annuler</button>
            <button onClick={deleteOrder} style={S.btn("danger")}>Supprimer</button>
          </div>
        </Modal>
      )}
    </>
  );
}


function UsersPage({ users, setUsers, currentUser }) {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const openAdd = () => { setForm({ login: "", password: "", role: "Opérateur", nom: "", prenom: "", email: "" }); setModal("add"); };
  const openEdit = (u) => { setForm({ ...u }); setModal("edit"); };

  const save = () => {
    if (!form.login || !form.nom) return alert("Login et nom obligatoires.");
    if (modal === "add") setUsers(prev => [...prev, { ...form, id: genId(prev) }]);
    else setUsers(prev => prev.map(u => u.id === form.id ? { ...form } : u));
    setModal(null);
  };

  const UserForm = () => (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={S.formRow}><label style={S.label}>Nom *</label><input style={S.input} value={form.nom || ""} onChange={e => setForm(f => ({ ...f, nom: e.target.value }))} /></div>
        <div style={S.formRow}><label style={S.label}>Prénom</label><input style={S.input} value={form.prenom || ""} onChange={e => setForm(f => ({ ...f, prenom: e.target.value }))} /></div>
      </div>
      <div style={S.formRow}><label style={S.label}>Email</label><input style={S.input} type="email" value={form.email || ""} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={S.formRow}><label style={S.label}>Login *</label><input style={S.input} value={form.login || ""} onChange={e => setForm(f => ({ ...f, login: e.target.value }))} /></div>
        <div style={S.formRow}><label style={S.label}>Mot de passe</label><input style={S.input} type="password" value={form.password || ""} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} /></div>
      </div>
      <div style={S.formRow}>
        <label style={S.label}>Rôle</label>
        <select style={S.select} value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
          <option value="Opérateur">Opérateur</option>
          <option value="Administrateur">Administrateur</option>
        </select>
      </div>
    </>
  );

  return (
    <div style={S.card}>
      <div style={S.sectionHeader}>
        <p style={S.sectionTitle}>Gestion des utilisateurs ({users.length})</p>
        <button onClick={openAdd} style={S.btn("primary")}>+ Nouvel utilisateur</button>
      </div>
      <table style={S.table}>
        <thead>
          <tr>{["Utilisateur", "Login", "Email", "Rôle", "Actions"].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td style={S.td}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={S.avatar(getAvatarColor(u.nom))}>{initials(u.nom, u.prenom)}</div>
                  <div><div style={{ fontWeight: 600 }}>{u.prenom} {u.nom}</div></div>
                </div>
              </td>
              <td style={{ ...S.td, fontFamily: "monospace", color: "#3b82f6" }}>{u.login}</td>
              <td style={{ ...S.td, color: "#64748b" }}>{u.email}</td>
              <td style={S.td}>
                <span style={S.badge(u.role === "Administrateur" ? "#7c3aed" : "#1d4ed8", u.role === "Administrateur" ? "#ede9fe" : "#dbeafe")}>{u.role}</span>
              </td>
              <td style={S.td}>
                {u.id !== currentUser.id && (
                  <button onClick={() => openEdit(u)} style={{ ...S.btn(""), padding: "5px 10px", fontSize: 12 }}>✏️ Modifier</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {(modal === "add" || modal === "edit") && (
        <Modal title={modal === "add" ? "Nouvel utilisateur" : "Modifier l'utilisateur"} onClose={() => setModal(null)} onSave={save}>
          <UserForm />
        </Modal>
      )}
    </div>
  );
}


function LogsPage({ logs }) {
  const logColors = { auth: { color: "#1d4ed8", bg: "#dbeafe" }, create: { color: "#059669", bg: "#d1fae5" }, update: { color: "#d97706", bg: "#fef3c7" }, delete: { color: "#dc2626", bg: "#fee2e2" } };
  return (
    <div style={S.card}>
      <p style={{ ...S.sectionTitle, margin: "0 0 16px" }}>Journal d'activité ({logs.length} entrées)</p>
      <table style={S.table}>
        <thead>
          <tr>{["Date", "Utilisateur", "Action", "Type"].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {logs.map(l => {
            const cfg = logColors[l.type] || { color: "#64748b", bg: "#f1f5f9" };
            return (
              <tr key={l.id}>
                <td style={{ ...S.td, color: "#64748b", whiteSpace: "nowrap", fontFamily: "monospace", fontSize: 12 }}>{l.date}</td>
                <td style={S.td}><span style={{ fontWeight: 600 }}>{l.user}</span></td>
                <td style={S.td}>{l.action}</td>
                <td style={S.td}><span style={S.badge(cfg.color, cfg.bg)}>{l.type}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}


export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [clients, setClients] = useState(CLIENTS_INIT);
  const [orders, setOrders] = useState(ORDERS_INIT);
  const [users, setUsers] = useState(USERS_INIT);
  const [logs] = useState(LOGS_INIT);

  if (!currentUser) return <LoginScreen onLogin={(u) => { setCurrentUser(u); setPage("dashboard"); }} />;

  const isAdmin = currentUser.role === "Administrateur";

  const navItems = [
    { id: "dashboard", label: "Tableau de bord", icon: "📊", section: "Général" },
    { id: "clients", label: "Clients", icon: "👥", section: "Gestion" },
    { id: "orders", label: "Commandes", icon: "📦", section: "Gestion" },
    ...(isAdmin ? [
      { id: "users", label: "Utilisateurs", icon: "🔐", section: "Administration" },
      { id: "logs", label: "Journal d'activité", icon: "📋", section: "Administration" },
    ] : []),
  ];

  const sections = [...new Set(navItems.map(n => n.section))];
  const pageTitle = navItems.find(n => n.id === page)?.label || "";

  return (
    <div style={S.app}>
      <div style={S.sidebar}>
        <div style={S.sidebarLogo}>
          <p style={S.sidebarLogoTitle}>⚡ SGCC</p>
          <p style={S.sidebarLogoSub}>Gestion Commandes & Clients</p>
        </div>
        <nav style={S.nav}>
          {sections.map(section => (
            <div key={section}>
              <p style={S.navSection}>{section}</p>
              {navItems.filter(n => n.section === section).map(n => (
                <div key={n.id} style={S.navItem(page === n.id)} onClick={() => setPage(n.id)}>
                  <span style={{ fontSize: 16 }}>{n.icon}</span>
                  {n.label}
                </div>
              ))}
            </div>
          ))}
        </nav>
        <div style={S.sidebarBottom}>
          <div style={S.userChip}>
            <div style={S.avatar(getAvatarColor(currentUser.nom))}>{initials(currentUser.nom, currentUser.prenom)}</div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{currentUser.prenom} {currentUser.nom}</div>
              <div style={{ color: "#8899bb", fontSize: 11 }}>{currentUser.role}</div>
            </div>
          </div>
          <div style={S.logoutBtn} onClick={() => setCurrentUser(null)}>
            <span>🚪</span> Déconnexion
          </div>
        </div>
      </div>

      <div style={S.main}>
        <div style={S.topbar}>
          <h1 style={S.topbarTitle}>{pageTitle}</h1>
          <span style={S.badge(isAdmin ? "#7c3aed" : "#1d4ed8", isAdmin ? "#ede9fe" : "#dbeafe")}>{currentUser.role}</span>
          <span style={{ color: "#94a3b8", fontSize: 13 }}>
            {new Date().toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </span>
        </div>
        <div style={S.content}>
          {page === "dashboard" && <Dashboard clients={clients} orders={orders} user={currentUser} />}
          {page === "clients" && <ClientsPage clients={clients} setClients={setClients} user={currentUser} />}
          {page === "orders" && <OrdersPage orders={orders} setOrders={setOrders} clients={clients} users={users} user={currentUser} />}
          {page === "users" && isAdmin && <UsersPage users={users} setUsers={setUsers} currentUser={currentUser} />}
          {page === "logs" && isAdmin && <LogsPage logs={logs} />}
        </div>
      </div>
    </div>
  );
}
