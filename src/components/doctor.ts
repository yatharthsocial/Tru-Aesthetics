import type { SocialLink } from "@/components/SocialLinks";

// Doctor and team details, as supplied by Trú Aesthetics.
// `story` holds the longer write-up for each doctor's profile page (/doctors/[slug]), one
// paragraph per entry. Add the clinic's text there; the section is hidden while it is empty.
export type Position = { title: string; place: string; period?: string };

export const DOCTOR = {
  slug: "dr-kirash-parthipady",
  name: "Dr. Kirash Parthipady",
  title: "Facial Plastic and Cosmetic Surgeon",
  qualifications: "MDS (OMFS) · AFCS · Maxillofacial Surgeon",
  intro:
    "Dr. Kirash, the founder of Trú Aesthetics, brings vast experience to our team, including a fellowship in Advanced Cosmetic Surgery from Mumbai and his status as a resident member of the American Association of Cosmetic Surgery (AACS). He specializes in cosmetic facial procedures, such as facelifts, rhinoplasty, and facial rejuvenation, and is committed to providing his patients with natural-looking results that enhance their unique features.",
  badge: { value: "AACS", label: "Resident Member" },
  credentials: [
    { value: "Fellowship", label: "Advanced Cosmetic Surgery, Mumbai" },
    { value: "MDS · AFCS", label: "Oral & Maxillofacial Surgery" },
  ],
  points: [
    "MDS (OMFS), AFCS, Maxillofacial Surgeon",
    "Fellowship in Advanced Cosmetic Surgery, Mumbai",
    "Resident Member of the American Association of Cosmetic Surgery (AACS)",
    "Facial Plastic and Cosmetic Surgeon",
  ],
  positions: [
    {
      title: "Founder",
      place:
        "Trú Aesthetics, Cosmetic Surgery and Hair Transplant Centre, Mangalore",
    },
    {
      title: "Director and CEO",
      place: "Janapriya Multispeciality Hospital, Mangalore",
    },
    {
      // The clinic's PDF says "Former president ... 2023 till date"; the dates mean it is current.
      title: "President",
      place: "KPCC Doctors Cell, Mangalore",
      period: "2023 to date",
    },
    {
      title: "Former Vice President",
      place: "KPCC Doctors Cell, Hassan District",
      period: "2020 to 2022",
    },
    {
      title: "Former Karnataka State Coordinator",
      place: "All India Medical Cell, Indian Youth Congress",
      period: "2018 to 2020",
    },
  ] as Position[],
  story: [] as string[],
  social: [
    { network: "facebook", url: "https://www.facebook.com/kirash.parthipady/" },
    {
      network: "instagram",
      url: "https://www.instagram.com/kirashparthipady/",
    },
  ] as SocialLink[],
};

export const TEAM = [
  {
    slug: "prof-dr-mohan-thomas",
    name: "Prof. Dr. Mohan Thomas",
    degrees: "M.D (USA) · FACS (USA)",
    role: "Cosmetic & Facial Plastic Surgeon",
    intro:
      "Prof. Dr. Mohan Thomas is an American-trained, triple-boarded cosmetic surgeon and facial plastic surgeon, and a Fellow of the American College of Surgeons. A former Visiting Scholar at Mount Sinai Medical Center, New York, he is a Clinical Professor of Surgery at DY Patil University and a consultant at Breach Candy Hospital, Mumbai. Trú Aesthetics works in association with his Mumbai practice.",
    credentials: [
      { value: "Triple-boarded", label: "Cosmetic & facial surgery" },
      { value: "M.D · FACS", label: "Trained in the USA" },
    ],
    points: [
      "Visiting Scholar, Mount Sinai Medical Center, New York",
      "Clinical Professor of Surgery, DY Patil University, Mumbai",
      "Consultant, Breach Candy Hospital, Mumbai",
    ],
    story: [] as string[],
    social: [
      {
        network: "instagram",
        url: "https://www.instagram.com/dr.mohan_thomas/",
      },
      {
        network: "website",
        url: "https://www.drmohanthomasaesthetics.com/about-doctor",
      },
    ] as SocialLink[],
  },
  {
    // Details from https://drjamesdsilva.com/about
    slug: "dr-james-dsilva",
    name: "Dr. James D'Silva",
    degrees: "M.S. · M.Ch. · DNB (Plastic Surgery)",
    role: "Plastic & Cosmetic Surgeon",
    intro:
      "Dr. James D'Silva is a senior plastic, reconstructive and aesthetic surgeon with over 20 years of surgical experience. He completed his M.S. and M.Ch. at Grant Medical College and Sir J.J. Group of Hospitals, Mumbai, followed by a fellowship in reconstructive micro-surgery at Ganga Hospital, Coimbatore. In practice dedicated to cosmetic surgery since 2005, he has a special interest in endoscopic breast augmentation.",
    credentials: [
      { value: "Fellowship", label: "Micro-surgery, Coimbatore" },
      { value: "M.Ch. · DNB", label: "Plastic Surgery" },
    ],
    points: [
      "M.S. (General Surgery) and M.Ch. (Plastic Surgery), Grant Medical College and Sir J.J. Group of Hospitals, Mumbai",
      "DNB (Plastic Surgery)",
      "Fellowship in Reconstructive Micro-surgery, Ganga Hospital, Coimbatore",
      "Dedicated cosmetic surgery practice since 2005",
      "Chief Editor of “Cosmetic Surgery & Medicine”, a six-volume clinical reference manual",
    ],
    story: [] as string[],
    social: [
      { network: "facebook", url: "https://www.facebook.com/drjamesdsilva" },
      { network: "instagram", url: "https://www.instagram.com/drjamesdsilva" },
      { network: "website", url: "https://drjamesdsilva.com/about" },
    ] as SocialLink[],
  },
  {
    slug: "dr-sana-aboobaker",
    name: "Dr. Sana Aboobaker",
    degrees: "MBBS · MS (ENT)",
    role: "Otorhinolaryngologist (ENT Surgeon)",
    intro:
      "Dr. Sana Aboobaker is an otorhinolaryngologist, a specialist in conditions of the ear, nose and throat. She holds an MBBS and an MS in ENT, and completed a fellowship in Cochlear Implant Surgery in Mumbai. Her specialist training adds valuable depth to our team, and she is committed to careful, thorough care that puts each patient's comfort, safety and wellbeing first.",
    credentials: [
      { value: "Fellowship", label: "Cochlear Implant Surgery, Mumbai" },
      { value: "MBBS · MS", label: "Otorhinolaryngology (ENT)" },
    ],
    points: [
      "MBBS, MS (ENT), Otorhinolaryngologist",
      "Fellowship in Cochlear Implant Surgery, Mumbai",
    ],
    story: [] as string[],
    social: [] as SocialLink[],
  },
];

/** Every doctor in one shape, for the profile pages. */
export const DOCTORS = [
  {
    slug: DOCTOR.slug,
    name: DOCTOR.name,
    degrees: DOCTOR.qualifications,
    role: DOCTOR.title,
    intro: DOCTOR.intro,
    points: DOCTOR.points,
    positions: DOCTOR.positions,
    story: DOCTOR.story,
    social: DOCTOR.social,
  },
  ...TEAM.map((doctor) => ({ ...doctor, positions: [] as Position[] })),
];

export const doctorHref = (slug: string) => `/doctors/${slug}`;

export const initials = (name: string) =>
  name
    .replace(/^(Prof\. )?Dr\. /, "")
    .split(" ")
    .map((word) => word[0])
    .join("");
