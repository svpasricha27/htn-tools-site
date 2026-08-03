'use client';
import { useState, useEffect } from 'react';

const clinicianTools = [
  {
    id: 'clinical',
    title: 'Primary Aldosteronism Clinical Decision Support',
    description: 'An interactive guideline-based tool for clinicians managing primary aldosteronism. Navigate screening, diagnosis, lateralization, and treatment decisions.',
    features: ['Screening & diagnostic algorithms', 'AVS interpretation guidance', 'MRA titration pathways', 'Guideline-aligned workflows'],
    href: 'https://pa-clinical-tool.htntools.com',
    color: '#2A6B6A',
    accent: '#E6F5F4',
    gradient: 'linear-gradient(135deg, #134E4A 0%, #1B6B68 40%, #2A8A86 100%)',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" style={{ width: '100%', height: '100%' }}>
        <rect x="10" y="12" width="42" height="56" rx="6" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
        <line x1="18" y1="24" x2="44" y2="24" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round"/>
        <line x1="18" y1="32" x2="38" y2="32" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="18" y1="38" x2="42" y2="38" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="18" y1="44" x2="36" y2="44" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="18" cy="56" r="3" fill="rgba(255,255,255,0.35)"/>
        <circle cx="28" cy="56" r="3" fill="#4ADE80" opacity="0.7"/>
        <circle cx="38" cy="56" r="3" fill="rgba(255,255,255,0.15)"/>
        <path d="M68 20 L68 60 M68 60 L108 60" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
        <path d="M72 52 L80 40 L88 46 L96 28 L104 34" stroke="#6DD5C8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="96" cy="28" r="3" fill="#6DD5C8"/>
      </svg>
    ),
  },
  {
    id: 'avs',
    title: 'Adrenal Vein Sampling (AVS) Interpretation',
    description: 'Interpret adrenal vein sampling results in seconds. Enter cortisol and aldosterone values to check cannulation success and calculate lateralization — with or without cosyntropin.',
    features: ['Selectivity index calculation', 'Lateralization index (LI)', 'Cosyntropin & basal protocols', 'Cannulation success checks'],
    href: 'https://avs-interpret.htntools.com',
    color: '#B45309',
    accent: '#FDF1E3',
    gradient: 'linear-gradient(135deg, #78350F 0%, #B45309 45%, #D97706 100%)',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" style={{ width: '100%', height: '100%' }}>
        {/* Left adrenal column */}
        <rect x="24" y="14" width="26" height="52" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
        <rect x="28" y="44" width="18" height="18" rx="3" fill="rgba(255,255,255,0.3)"/>
        <text x="37" y="77" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="sans-serif">L</text>
        {/* Right adrenal column — dominant side */}
        <rect x="70" y="14" width="26" height="52" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <rect x="74" y="26" width="18" height="36" rx="3" fill="#FBBF24" opacity="0.85"/>
        <text x="83" y="77" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="sans-serif">R</text>
        {/* Lateralization ratio badge */}
        <circle cx="60" cy="30" r="10" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
        <path d="M55 30 L59 34 L65 26" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },
  {
    id: 'smbp',
    title: 'Self-Measured Blood Pressure Calibration Tool',
    description: 'Calibrate home blood pressure monitors against office readings. Supports clinicians in interpreting self-measured blood pressure data with greater accuracy.',
    features: ['Device calibration protocol', 'Reading comparison interface', 'Printable reports', 'Evidence-based thresholds'],
    href: 'https://smbp-calibration.htntools.com',
    color: '#7A3B8F',
    accent: '#F3ECF6',
    gradient: 'linear-gradient(135deg, #4A1D6A 0%, #6B3A85 40%, #8E55A8 100%)',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" style={{ width: '100%', height: '100%' }}>
        <rect x="30" y="8" width="60" height="64" rx="12" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
        <text x="60" y="36" textAnchor="middle" fill="white" fontSize="18" fontWeight="600" fontFamily="sans-serif" opacity="0.9">120</text>
        <text x="60" y="52" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="13" fontFamily="sans-serif">/80</text>
        <rect x="42" y="58" width="36" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
        <rect x="42" y="58" width="24" height="6" rx="3" fill="#C084FC" opacity="0.6"/>
        <circle cx="16" cy="40" r="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
        <circle cx="104" cy="40" r="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
        <path d="M13 40 L19 40" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
        <path d="M16 37 L16 43" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
      </svg>
    ),
  },
];

const patientTools = [
  {
    id: 'patient',
    title: 'Your Guide to Primary Aldosteronism',
    description: 'A patient-friendly guide to understanding primary aldosteronism — what it is, why treatment matters, and how to navigate decisions about medication vs. surgery.',
    features: ['Plain-language education', 'Treatment decision questionnaire', 'Medication comparison guide', 'Surgery & AVS explainers'],
    href: 'https://pa-patient-guide.htntools.com',
    color: '#1B5A8A',
    accent: '#E8F0F8',
    gradient: 'linear-gradient(135deg, #0F3654 0%, #1B5A8A 40%, #2878B5 100%)',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" style={{ width: '100%', height: '100%' }}>
        <circle cx="60" cy="28" r="14" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
        <circle cx="60" cy="24" r="5" fill="rgba(255,255,255,0.3)"/>
        <path d="M52 35 Q60 42 68 35" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none"/>
        <path d="M38 52 L50 48 L60 58 L70 44 L82 52" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M38 52 L50 48 L60 58 L70 44 L82 52 L82 68 L38 68 Z" fill="url(#patGrad)" opacity="0.3"/>
        <defs><linearGradient id="patGrad" x1="60" y1="44" x2="60" y2="68"><stop stopColor="#60A5FA" stopOpacity="0.4"/><stop offset="1" stopColor="#60A5FA" stopOpacity="0"/></linearGradient></defs>
        <circle cx="60" cy="58" r="3" fill="#60A5FA"/>
      </svg>
    ),
  },
];

function ToolCard({ tool, hoveredTool, setHoveredTool }) {
  const isHovered = hoveredTool === tool.id;
  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHoveredTool(tool.id)}
      onMouseLeave={() => setHoveredTool(null)}
      style={{
        display: 'block',
        background: 'white',
        borderRadius: 20,
        border: '1px solid #E8ECF0',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isHovered
          ? `0 20px 60px ${tool.color}18, 0 4px 16px rgba(0,0,0,0.06)`
          : '0 1px 4px rgba(0,0,0,0.04)',
        borderColor: isHovered ? `${tool.color}40` : '#E8ECF0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Illustrated Header */}
      <div style={{
        height: 120,
        background: tool.gradient,
        borderRadius: '20px 20px 0 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 24px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -30, right: -30,
          width: 100, height: 100, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)',
        }} />
        <div style={{
          position: 'absolute', bottom: -20, left: -15,
          width: 70, height: 70, borderRadius: '50%',
          background: 'rgba(255,255,255,0.04)',
        }} />
        <div style={{ width: 120, height: 80, position: 'relative', zIndex: 1 }}>
          {tool.icon}
        </div>
      </div>

      <div style={{ padding: '24px 28px 28px' }}>
        <h3 style={{
          fontSize: 'clamp(17px, 2.5vw, 20px)',
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontWeight: 400, lineHeight: 1.3,
          marginBottom: 10, color: '#1A1A2E',
        }}>
          {tool.title}
        </h3>

        <p style={{
          fontSize: 14, lineHeight: 1.65,
          color: '#5A6577', marginBottom: 18,
        }}>
          {tool.description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 16 }}>
          {tool.features.map((f, j) => (
            <div key={j} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              fontSize: 12.5, color: '#6B7785', fontWeight: 400,
            }}>
              <div style={{
                width: 5, height: 5, borderRadius: '50%',
                background: tool.color, opacity: 0.5, flexShrink: 0,
              }} />
              {f}
            </div>
          ))}
        </div>

        {/* Launch button */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '8px 16px', borderRadius: 8,
          background: isHovered ? tool.color : tool.accent,
          color: isHovered ? 'white' : tool.color,
          fontSize: 13, fontWeight: 600,
          transition: 'all 0.3s ease',
        }}>
          Open tool →
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [hoveredTool, setHoveredTool] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const year = new Date().getFullYear();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#FAFBFC',
      fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      color: '#1A1A2E',
      overflowX: 'hidden',
    }}>

      {/* ── Hero ────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(165deg, #0F1B2D 0%, #162A45 40%, #1B3A5C 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} />
        <div style={{
          position: 'absolute', top: -120, right: -80,
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(42,107,106,0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', bottom: -100, left: -60,
          width: 350, height: 350, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(27,90,138,0.2) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />

        <div style={{
          maxWidth: 1000, margin: '0 auto', padding: '80px 32px 72px',
          position: 'relative', zIndex: 1,
        }}>
          <div style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            marginBottom: 28,
          }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '8px 16px', borderRadius: 100,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)',
              letterSpacing: 0.3,
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#4ADE80',
                boxShadow: '0 0 8px rgba(74,222,128,0.5)',
              }} />
              Evidence-based clinical tools
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(42px, 6vw, 72px)',
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontWeight: 400, lineHeight: 1.08,
            color: 'white', marginBottom: 24, maxWidth: 700,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
          }}>
            Hypertension tools,{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #6DD5C8 0%, #4AA8D4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              reimagined
            </span>
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 19px)',
            lineHeight: 1.65, color: 'rgba(255,255,255,0.6)',
            maxWidth: 520, fontWeight: 300,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}>
            Free, open-access digital tools for clinicians and patients
            navigating hypertension diagnosis and management.
          </p>

          <div style={{
            marginTop: 56, opacity: loaded ? 0.4 : 0,
            transition: 'opacity 1s ease 0.6s',
            display: 'flex', alignItems: 'center', gap: 8,
            color: 'rgba(255,255,255,0.4)', fontSize: 12,
            fontWeight: 500, letterSpacing: 1, textTransform: 'uppercase',
          }}>
            <div style={{
              width: 20, height: 32, borderRadius: 10,
              border: '1.5px solid rgba(255,255,255,0.25)',
              display: 'flex', justifyContent: 'center', paddingTop: 6,
            }}>
              <div style={{
                width: 3, height: 8, borderRadius: 2,
                background: 'rgba(255,255,255,0.4)',
                animation: 'scrollBounce 2s ease-in-out infinite',
              }} />
            </div>
            Explore tools
          </div>
        </div>
      </div>

      {/* ── Two-Column Tools Section ─────────────────── */}
      <div style={{
        maxWidth: 1080, margin: '0 auto',
        padding: '72px 32px 40px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 0,
          alignItems: 'start',
        }}>
          {/* Left Column — Clinician Tools */}
          <div style={{
            padding: '36px 32px',
            background: 'linear-gradient(180deg, #F5FAF9 0%, #FAFBFC 100%)',
            borderRadius: '24px 0 0 24px',
            border: '1px solid #E0EDEB',
            borderRight: 'none',
            minHeight: 600,
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: 2.5, color: '#2A6B6A', marginBottom: 8,
            }}>
              For Clinicians
            </div>
            <p style={{ fontSize: 13, color: '#6B8A87', marginBottom: 24, lineHeight: 1.5 }}>
              Decision support and calibration tools for healthcare professionals.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {clinicianTools.map(tool => (
                <ToolCard key={tool.id} tool={tool} hoveredTool={hoveredTool} setHoveredTool={setHoveredTool} />
              ))}
            </div>
          </div>

          {/* Right Column — Patient Tools */}
          <div style={{
            padding: '36px 32px',
            background: 'linear-gradient(180deg, #F4F7FB 0%, #FAFBFC 100%)',
            borderRadius: '0 24px 24px 0',
            border: '1px solid #D8E3EE',
            borderLeft: '2px solid #CBD5E1',
            minHeight: 600,
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: 2.5, color: '#1B5A8A', marginBottom: 8,
            }}>
              For Patients
            </div>
            <p style={{ fontSize: 13, color: '#6B849A', marginBottom: 24, lineHeight: 1.5 }}>
              Guides and resources to help you understand and manage your condition.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {patientTools.map(tool => (
                <ToolCard key={tool.id} tool={tool} hoveredTool={hoveredTool} setHoveredTool={setHoveredTool} />
              ))}
              {/* Coming soon placeholder */}
              <div style={{
                borderRadius: 20, padding: '32px 28px',
                border: '2px dashed #CBD5E1',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 28, marginBottom: 8, opacity: 0.4 }}>🔜</div>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#94A3B8', marginBottom: 4 }}>
                  More patient tools coming soon
                </p>
                <p style={{ fontSize: 12, color: '#B0BEC5' }}>
                  We're developing additional resources for patients with hypertension.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── About / Mission ─────────────────────────── */}
      <div style={{
        maxWidth: 1000, margin: '0 auto',
        padding: '40px 32px 60px',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #F8F9FB 0%, #F0F2F5 100%)',
          borderRadius: 20, padding: '48px 44px',
          border: '1px solid #E8ECF0',
        }}>
          <div style={{ maxWidth: 600 }}>
            <h3 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 28, fontWeight: 400, lineHeight: 1.3,
              color: '#1A1A2E', marginBottom: 16,
            }}>
              Built on evidence,{' '}
              <span style={{ fontStyle: 'italic', color: '#2A6B6A' }}>designed for practice</span>
            </h3>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: '#5A6577',
              marginBottom: 12,
            }}>
              These tools are developed to bridge the gap between the latest clinical evidence
              and everyday practice. Each tool is grounded in current guidelines and designed
              with both clinicians and patients in mind.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: '#5A6577' }}>
              All tools are free, open-access, and continuously refined based on user feedback
              and emerging evidence. More tools are in development.
            </p>
          </div>
        </div>
      </div>

      {/* ── Footer ──────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid #E8ECF0',
        padding: '32px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 20, color: '#1A1A2E',
            marginBottom: 12,
          }}>
            HTN<span style={{ fontWeight: 400, fontStyle: 'italic', color: '#2A6B6A' }}>tools</span>
          </div>
          <p style={{
            fontSize: 13, color: '#8896A6', lineHeight: 1.6,
            marginBottom: 6,
          }}>
            © {year} Dr. Sachin Pasricha. All rights reserved.
          </p>
          <p style={{
            fontSize: 12, color: '#A8B2BE', lineHeight: 1.5,
          }}>
            These tools are for educational and clinical decision-support purposes only and do not replace
            professional medical judgment. Always use in conjunction with clinical assessment.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(6px); opacity: 1; }
        }
        * { box-sizing: border-box; margin: 0; }
        a:focus-visible { outline: 2px solid #2A6B6A; outline-offset: 4px; border-radius: 20px; }
        @media (max-width: 700px) {
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="borderRadius: '24px 0 0 24px'"] {
            border-radius: 24px 24px 0 0 !important;
            border-right: 1px solid #E0EDEB !important;
            border-bottom: none !important;
          }
          div[style*="borderRadius: '0 24px 24px 0'"] {
            border-radius: 0 0 24px 24px !important;
            border-left: 1px solid #D8E3EE !important;
            border-top: 2px solid #CBD5E1 !important;
          }
        }
      `}</style>
    </div>
  );
}
