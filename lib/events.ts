export interface EventItem {
  slug: string;
  title: string;
  summary: string;
  status: "upcoming" | "watch" | "past";
  audience: "babies" | "kids" | "teens" | "family";
  relatedClubSlugs?: string[];
  cost: string;
  freeNote?: string;
  endDate?: string;
  eventDates?: Array<{
    sortDate: string;
    startLabel: string;
    title?: string;
    ageLabel?: string;
  }>;
  sortDate: string;
  startLabel: string;
  venue: string;
  ageLabel: string;
  sourceName: string;
  sourceUrl: string;
  imageUrl: string;
  note: string;
}

export interface MumsItem {
  slug: string;
  title: string;
  summary: string;
  schedule: string;
  venue: string;
  sourceName: string;
  sourceUrl: string;
  relatedClubSlug?: string;
  excludedDates?: string[];
}

export const eventsVerifiedDate = "3 December 2026";

export const childFriendlyEvents: EventItem[] = [
  {
    slug: "gibraltar-christmas-attractions-2026",
    title: "Gibraltar Christmas Attractions",
    summary:
      "Christmas fair rides in John Mackintosh Square, launching alongside the Festival of Lights and running daily through the festive season.",
    status: "upcoming",
    audience: "family",
    cost: "See organiser",
    endDate: "2027-01-05",
    sortDate: "2026-11-20",
    startLabel: "20 November 2026-5 January 2027; daily 13:00-19:00 from 21 November",
    venue: "John Mackintosh Square",
    ageLabel: "All ages",
    sourceName: "gibraltar.gov.gi",
    sourceUrl:
      "https://www.gibraltar.gov.gi/press-releases/christmas-fair-attractions-2026-8792026-12566",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 12 November 2026 from HM Government's official announcement. The fair attractions open at 6:30pm on Friday 20 November with free rides that evening, then run daily in John Mackintosh Square from 1pm to 7pm from 21 November to 5 January; rides cost £3, except on 10 December when they are free for the GBC Open Day fundraiser.",
  },
  {
    slug: "ditzyb-drop-in-crafts-weekdays-2026",
    title: "Drop-in Crafts",
    summary:
      "A weekday open craft workshop where teens can choose a project or bring one to work on, with materials and equipment available.",
    status: "upcoming",
    audience: "teens",
    cost: "From £10; standard ticket £15",
    endDate: "2026-12-31",
    sortDate: "2026-12-01",
    startLabel: "Weekdays from 1 December 2026, 10:30-15:30",
    venue: "DitzyB Arts & Craft Supplies, Main Street",
    ageLabel: "Teens and adults",
    sourceName: "Ditzy B",
    sourceUrl:
      "https://www.ditzyb.store/collections/tickets/products/coffee-crafts",
    imageUrl:
      "https://images.theshopcalendar.com/event/300087/Copy_of_Copy_of_pottery_painting_%281%29.jpg?1789640812",
    note:
      "Verified on 12 November 2026 from Ditzy B's live Shop Calendar feed and ticket product. The calendar lists Drop-in Crafts for adults and teens on weekdays from 10:30am to 3:30pm, starting 1 December. The product lists a £15 standard ticket, ceramic painting from £10 plus the ceramic chosen, and alternative rates for project continuation or workshop/equipment use.",
  },
  {
    slug: "tea-with-santa-sunborn-2026",
    title: "Tea with Santa",
    summary:
      "A festive family afternoon tea with a visit to Santa's grotto and children's entertainment.",
    status: "upcoming",
    audience: "family",
    cost: "£18-£32; under-4s eat free",
    eventDates: [
      { sortDate: "2026-12-05", startLabel: "5 December 2026, 14:30" },
      { sortDate: "2026-12-12", startLabel: "12 December 2026, 14:30" },
      { sortDate: "2026-12-19", startLabel: "19 December 2026, 14:30" },
    ],
    endDate: "2026-12-19",
    sortDate: "2026-12-05",
    startLabel: "5-19 December 2026, Saturdays at 14:30",
    venue: "Sunborn Gibraltar, Ocean Village",
    ageLabel: "Families; under-4s eat free",
    sourceName: "buytickets.gi",
    sourceUrl: "https://www.buytickets.gi/events/tea-with-santa-1404",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 5 November 2026 from the live BuyTickets listing. Tea with Santa runs on four Saturdays at 2:30pm, with a grotto visit, children's entertainment and festive afternoon tea served to the table. Booking is mandatory.",
  },
  {
    slug: "sunday-roast-with-santa-sunborn-2026",
    title: "Sunday Roast with Santa",
    summary:
      "A family Sunday roast buffet with a chance to meet Santa at Sunborn Gibraltar.",
    status: "upcoming",
    audience: "family",
    cost: "£20-£48",
    eventDates: [
      { sortDate: "2026-12-06", startLabel: "6 December 2026, 13:00" },
      { sortDate: "2026-12-13", startLabel: "13 December 2026, 13:00" },
      { sortDate: "2026-12-20", startLabel: "20 December 2026, 13:00" },
    ],
    endDate: "2026-12-20",
    sortDate: "2026-12-06",
    startLabel: "6-20 December 2026, Sundays at 13:00",
    venue: "Sunborn Gibraltar, Ocean Village",
    ageLabel: "Families",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/sunday-roast-with-santa-1405",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 5 November 2026 from the live BuyTickets listing. The family buffet and Santa visit run on four Sundays at 1pm; booking is mandatory.",
  },
  {
    slug: "gema-christmas-workshop-2026",
    title: "Christmas Workshop",
    summary:
      "A hands-on festive papercraft workshop for children, with parents welcome to join the session.",
    status: "upcoming",
    audience: "kids",
    cost: "£5",
    eventDates: [
      { sortDate: "2026-12-03", startLabel: "3 December 2026, 16:30-17:30" },
      { sortDate: "2026-12-17", startLabel: "17 December 2026, 16:30-17:30" },
    ],
    endDate: "2026-12-17",
    sortDate: "2026-12-03",
    startLabel: "3 and 17 December 2026, 16:30-17:30",
    venue: "GEMA Art Gallery, Line Wall Road",
    ageLabel: "Ages 6-12; parents welcome",
    sourceName: "buytickets.gi",
    sourceUrl: "https://www.buytickets.gi/events/christmas-workshop-1431",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 26 November 2026 from the live BuyTickets listing. Gibraltar Cultural Services' festive papercraft workshop is at GEMA Art Gallery on 3 and 17 December, from 4:30pm to 5:30pm. It is for ages 6-12, costs £5, welcomes parents to take part, and asks families to contact the organiser in advance if a child needs additional support.",
  },
  {
    slug: "ghs-christmas-flower-show-2026",
    title: "GHS Christmas Flower Show",
    summary:
      "A festive flower show with creative youth entry categories and seasonal displays to visit at John Mackintosh Hall.",
    status: "upcoming",
    audience: "family",
    cost: "Free for children and GHS members; £10 non-members",
    endDate: "2026-12-04",
    sortDate: "2026-11-30",
    startLabel: "30 November-4 December 2026",
    venue: "Lower Exhibition Room, John Mackintosh Hall",
    ageLabel: "Children and teens; youth categories up to 17",
    sourceName: "Gibraltar Horticultural Society",
    sourceUrl:
      "https://gibraltarhorticulturalsociety.com/xmas-flower-show",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 25 November 2026 from the Gibraltar Horticultural Society's official event page. Children can enter any category free, with dedicated youth classes for natural-material Christmas decorations, pine-cone decorations and winter holiday displays; judging is split into up-to-11 and ages 12-17 groups. Entries are delivered on 30 November, judging is on 1 December, and the show closes on 4 December.",
  },
  {
    slug: "wonder-of-christmas-2026",
    title: "The Wonder of Christmas",
    summary:
      "A festive choral concert of harmonies and Christmas favourites by Harmonics Choir.",
    status: "upcoming",
    audience: "family",
    cost: "£15",
    eventDates: [
      { sortDate: "2026-12-07", startLabel: "7 December 2026, 19:30" },
      { sortDate: "2026-12-08", startLabel: "8 December 2026, 19:30" },
    ],
    endDate: "2026-12-08",
    sortDate: "2026-12-07",
    startLabel: "7-8 December 2026, 19:30",
    venue: "Holy Trinity Cathedral",
    ageLabel: "All ages",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/the-wonder-of-christmas-1394",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 7 November 2026 from the live BuyTickets listing. Harmonics Choir presents this festive concert at 7:30pm on Monday 7 and Tuesday 8 December at Holy Trinity Cathedral; tickets are £15.",
  },
  {
    slug: "gampa-christmas-sleepover-2026",
    title: "Christmas Sleepover",
    summary:
      "A festive family show in which a group of children set off on a magical journey to rediscover the spirit of Christmas.",
    status: "upcoming",
    audience: "family",
    cost: "£10",
    eventDates: [
      { sortDate: "2026-12-08", startLabel: "8 December 2026, 19:00" },
      { sortDate: "2026-12-09", startLabel: "9 December 2026, 19:00" },
    ],
    endDate: "2026-12-09",
    sortDate: "2026-12-08",
    startLabel: "8-9 December 2026, 19:00",
    venue: "John Mackintosh Hall",
    ageLabel: "Entire family",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/christmas-sleepover-1424",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 18 November 2026 from the live BuyTickets listing. Gibraltar Academy of Music and Performing Arts presents a show about children at their annual Christmas sleepover who begin a magical journey to rediscover the spirit of Christmas. The organiser describes it as an exciting, fun-filled show for the entire family; performances are at 7pm on Tuesday 8 and Wednesday 9 December, with £10 tickets.",
  },
  {
    slug: "golden-week-family-bingo-2026",
    title: "Golden Bingo",
    summary:
      "A Golden Week bingo afternoon with tea, music and a raffle, welcoming older people with family and friends of all ages.",
    status: "upcoming",
    audience: "family",
    cost: "£10",
    sortDate: "2026-12-09",
    startLabel: "9 December 2026, 16:30",
    venue: "Calpe Rowing Club",
    ageLabel: "Families and all ages",
    sourceName: "gibraltar.gov.gi",
    sourceUrl:
      "https://www.gibraltar.gov.gi/press-releases/golden-week-returns-with-a-celebration-of-friendship-fun-and-community-9542026-12650",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 3 December 2026 from HM Government's updated Golden Week announcement. Golden Bingo is at Calpe Rowing Club at 4:30pm on Wednesday 9 December, with afternoon tea, music and a raffle. It is for people aged 60 and over, and family and friends of all ages are encouraged to join; tickets are £10 from BookGem Bookshop, with proceeds for GBC Open Day.",
  },
  {
    slug: "danza-academy-choreography-competition-2026",
    title: "Danza Academy's Choreography Competition 2026",
    summary:
      "A stage competition showcasing choreography from Danza Academy performers.",
    status: "upcoming",
    audience: "teens",
    cost: "£15",
    sortDate: "2026-12-10",
    startLabel: "10 December 2026, 19:00",
    venue: "Inces Hall Theatre",
    ageLabel: "Dance students, teens and their families",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/danza-academys-choreography-competition-2026-1416",
    imageUrl:
      "https://www.buytickets.gi/uploads/events/oPE6m_danza_academy_800x450.jpg",
    note:
      "Verified on 9 November 2026 from the live BuyTickets listing. Danza Academy's competition is at Inces Hall Theatre on Thursday 10 December at 7pm; tickets are £15. The organiser has not published a specific age range.",
  },
  {
    slug: "gibraltar-christmas-saturdays-2026",
    title: "Christmas Saturdays",
    summary:
      "Two festive Saturdays of community Christmas entertainment in Gibraltar.",
    status: "upcoming",
    audience: "family",
    cost: "See organiser",
    eventDates: [
      {
        sortDate: "2026-12-05",
        startLabel: "5 December 2026",
      },
      {
        sortDate: "2026-12-12",
        startLabel: "12 December 2026",
      },
    ],
    sortDate: "2026-12-05",
    startLabel: "5 December, 10:30-15:00; 12 December, 10:30-14:30",
    venue: "Main Street, Casemates Square and Cathedral Square",
    ageLabel: "All ages",
    sourceName: "gibraltar.gov.gi",
    sourceUrl:
      "https://www.gibraltar.gov.gi/press-releases/christmas-saturdays-in-town-2026-8812026-12568",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 12 November 2026 from HM Government's official programme. Christmas Saturdays bring family-friendly entertainment to Main Street: Renditions Choir, GFA Play Makers, DJs, GBC Open Day and bands on 5 December; and On-X, school choir, bands and a Lindsay Olivero flamenco Zambomba on 12 December.",
  },
  {
    slug: "ditzyb-christmas-ceramic-painting-2026",
    title: "Christmas Ceramic Painting",
    summary:
      "A festive ceramic-painting workshop at Ditzy B for families and young makers.",
    status: "upcoming",
    audience: "family",
    cost: "£15",
    sortDate: "2026-12-12",
    startLabel: "12 December 2026; contact organiser for time",
    venue: "DitzyB Arts & Craft Supplies, Main Street",
    ageLabel: "Families; check suitability with organiser",
    sourceName: "Ditzy B",
    sourceUrl: "https://www.ditzyb.store/products/christmas-ceramic-painting",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 3 December 2026 from Ditzy B's live Shop Calendar listing and ticket product. The Christmas ceramic-painting workshop is listed for 12 December and costs £15; the organiser has not published age guidance or a session time on the accessible listing.",
  },
  {
    slug: "christmas-on-strings-2026",
    title: "Concerts by Candlelight: Christmas on Strings",
    summary:
      "A candlelit Christmas concert with a string quartet, Nathan Payas and soloists from the Gibraltar Youth Choir.",
    status: "upcoming",
    audience: "family",
    cost: "£15",
    eventDates: [
      { sortDate: "2026-12-14", startLabel: "14 December 2026, 19:00" },
      { sortDate: "2026-12-15", startLabel: "15 December 2026, 19:00" },
    ],
    endDate: "2026-12-15",
    sortDate: "2026-12-14",
    startLabel: "14-15 December 2026, 19:00",
    venue: "Holy Trinity Cathedral",
    ageLabel: "All ages",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/concerts-by-candlelight-christmas-on-strings-1385",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 7 November 2026 from the live BuyTickets listing and Gibraltar Cultural Services' official announcement. The two performances begin at 7pm and cost £15, including mulled wine and mince pies.",
  },
  {
    slug: "winter-arts-showcase-2026",
    title: "Winter Arts Showcase",
    summary:
      "A festive evening celebrating Prior Park School Gibraltar students' creativity and achievement across the arts.",
    status: "upcoming",
    audience: "family",
    cost: "£15",
    sortDate: "2026-12-15",
    startLabel: "15 December 2026, 17:45-19:00",
    venue: "Sunborn Gibraltar, Ocean Village",
    ageLabel: "School-age performers, families and supporters",
    sourceName: "buytickets.gi",
    sourceUrl: "https://www.buytickets.gi/events/winter-arts-showcase-1419",
    imageUrl:
      "https://www.buytickets.gi/uploads/events/ChbjU_WAS_2026_-_POSTER_TBC___800_x_450_px_.png",
    note:
      "Verified on 14 November 2026 from the live BuyTickets listing. Prior Park School Gibraltar's Winter Arts Showcase runs from 5:45pm to 7pm on Tuesday 15 December at Sunborn Gibraltar, with £15 tickets. The school describes it as a festive celebration of its students' creativity, talent and achievement across the arts.",
  },
  {
    slug: "baila-a-la-navidad-2026",
    title: "Baila a la Navidad",
    summary:
      "A family-centred flamenco Christmas show combining dance, villancicos and traditional rhythms.",
    status: "upcoming",
    audience: "family",
    cost: "£20",
    sortDate: "2026-12-16",
    startLabel: "16 December 2026, 18:00",
    venue: "John Mackintosh Hall",
    ageLabel: "All ages",
    sourceName: "buytickets.gi",
    sourceUrl: "https://www.buytickets.gi/events/baila-a-la-navidad-1393",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 7 November 2026 from the live BuyTickets listing. David Morales brings flamenco dance, Christmas carols and traditional instruments to the John Mackintosh Hall at 6pm, with the organiser presenting it as a way to share festive traditions with younger generations.",
  },
  {
    slug: "bayside-christmas-concert-2026",
    title: "Bayside Christmas Concert 2026",
    summary:
      "A festive evening of music, dance and drama presented by Bayside School students.",
    status: "upcoming",
    audience: "teens",
    cost: "£8",
    sortDate: "2026-12-17",
    startLabel: "17 December 2026, 19:30",
    venue: "Bayside School",
    ageLabel: "School-age performers, families and supporters",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/bayside-christmas-concert-2026-1428",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 1 December 2026 from the live BuyTickets listing. Bayside School's Music, Dance and Drama departments present festive entertainment on Thursday 17 December at 7:30pm; doors open at 7pm and tickets cost £8.",
  },
  {
    slug: "gibraltars-big-zambomba-2026",
    title: "Gibraltar's Big Zambomba",
    summary:
      "A festive Andalusian flamenco celebration with villancicos, palmas and rumbas, inviting families and friends to share the Christmas spirit.",
    status: "upcoming",
    audience: "family",
    cost: "£25-£32",
    sortDate: "2026-12-27",
    startLabel: "27 December 2026, 17:00",
    venue: "Inces Hall Theatre",
    ageLabel: "Families; check suitability with organiser",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/gibraltars-big-zambomba-1426",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 25 November 2026 from the live BuyTickets listing. Carmen Beltrán y sus Canasteros bring an Andalusian Christmas Zambomba to Inces Hall at 5pm, with flamenco, villancicos, palmas and rumbas. The organiser invites families and friends to join the celebration; tickets are £25-£32 and no specific age guidance is published.",
  },
  {
    slug: "tea-with-santa-mons-calpe-suite-2026",
    title: "Tea with Santa at Mons Calpe Suite",
    summary:
      "A festive afternoon tea with Santa at the Top of the Rock, including complimentary return cable-car travel with a booking.",
    status: "upcoming",
    audience: "family",
    cost: "See organiser",
    eventDates: [
      { sortDate: "2026-12-20", startLabel: "20 December 2026, reservations 12:00-16:00" },
      { sortDate: "2026-12-21", startLabel: "21 December 2026, reservations 12:00-16:00" },
      { sortDate: "2026-12-22", startLabel: "22 December 2026, reservations 12:00-16:00" },
    ],
    endDate: "2026-12-22",
    sortDate: "2026-12-20",
    startLabel: "20-22 December 2026, reservations 12:00-16:00",
    venue: "Mons Calpe Suite, Top of the Rock",
    ageLabel: "Families",
    sourceName: "visitgibraltar.gi",
    sourceUrl:
      "https://www.visitgibraltar.gi/index.php/events/tea-with-santa-at-mons-calpe-suite",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 30 November 2026 from Visit Gibraltar's live event listing. Afternoon tea with Santa is available on 20, 21 and 22 December; reservations run from noon to 4pm and the last cable car down is at 5:45pm. Return cable-car travel is complimentary with a booking; contact the organiser for prices and reservations.",
  },
  {
    slug: "ditzyb-kids-christmas-workshop-2026",
    title: "Kid's Christmas Workshop",
    summary:
      "A festive craft workshop at Ditzy B, open to all ages with younger children accompanied by an adult.",
    status: "upcoming",
    audience: "kids",
    cost: "£20",
    sortDate: "2026-12-22",
    startLabel: "22 December 2026; contact organiser for time",
    venue: "DitzyB Arts & Craft Supplies, Main Street",
    ageLabel: "All ages; under-6s must be accompanied",
    sourceName: "Ditzy B",
    sourceUrl: "https://www.ditzyb.store/products/kids-christmas-workshop",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 3 December 2026 from Ditzy B's live Shop Calendar listing and ticket product. The workshop is listed for 22 December, costs £20, is open to all ages, and requires children under 6 to be accompanied. The organiser has not published a session time on the accessible listing.",
  },
  {
    slug: "sunborn-christmas-eve-dinner-2026",
    title: "Christmas Eve Dinner at Sunborn Gibraltar",
    summary:
      "A family Christmas Eve dinner with festive dining, live music and a visit from Santa.",
    status: "upcoming",
    audience: "family",
    cost: "£32-£65; under-4s eat free",
    sortDate: "2026-12-24",
    startLabel: "24 December 2026, 19:00-22:30",
    venue: "Sunborn Gibraltar, Ocean Village",
    ageLabel: "Families; under-4s eat free",
    sourceName: "visitgibraltar.gi",
    sourceUrl:
      "https://www.visitgibraltar.gi/index.php/events/Christmas-Eve-Dinner-Sunborn-Gibraltar",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 30 November 2026 from Visit Gibraltar's live event listing. The Christmas Eve buffet at Barbary Restaurant & Bar or Christmas Eve menu at Sunborn Gastrobar runs from 7pm to 10:30pm, with live music and a Santa visit. It costs £65 per adult and £32 per child aged 4-12; children under 4 eat free.",
  },
  {
    slug: "sunborn-christmas-family-day-lunch-2026",
    title: "Christmas Family Day Lunch",
    summary:
      "A Christmas Day buffet lunch with live music, children's entertainment and a visit from Santa.",
    status: "upcoming",
    audience: "family",
    cost: "£42-£85; under-4s eat free",
    sortDate: "2026-12-25",
    startLabel: "25 December 2026, 13:00-16:00",
    venue: "Aurora Ballroom, Sunborn Gibraltar",
    ageLabel: "Families; children under 4 eat free",
    sourceName: "visitgibraltar.gi",
    sourceUrl:
      "https://www.visitgibraltar.gi/events/christmas-family-lunch-aurora-sunborn",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 26 November 2026 from Visit Gibraltar's live event listing. Sunborn's Christmas Day buffet in the Aurora Ballroom runs from 1pm to 4pm, with a welcome drink, live music, children's entertainment and a Santa visit. It costs £85 per adult and £42 per child aged 4-12; children under 4 eat free.",
  },
  {
    slug: "sunborn-christmas-day-gastrobar-lunch-2026",
    title: "Christmas Day Lunch at Sunborn Gastrobar",
    summary:
      "A Christmas Day three-course lunch with children's entertainment and a visit from Santa.",
    status: "upcoming",
    audience: "family",
    cost: "£42-£85; under-4s eat free",
    sortDate: "2026-12-25",
    startLabel: "25 December 2026, from 13:00",
    venue: "Sunborn Gastrobar, Ocean Village",
    ageLabel: "Families; children under 4 eat free",
    sourceName: "visitgibraltar.gi",
    sourceUrl:
      "https://www.visitgibraltar.gi/index.php/events/christmas-day-lunch-at-sunborn-gastrobar",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 30 November 2026 from Visit Gibraltar's live event listing. The Christmas Day Gastrobar lunch begins at 1pm and includes a welcome drink, three-course menu, festive sharing sides, children's entertainment in the Aurora Ballroom and a Santa visit. It costs £85 per adult and £42 per child aged 4-12; children under 4 eat free.",
  },
  {
    slug: "sunborn-christmas-day-afternoon-tea-2026",
    title: "Christmas Day Afternoon Tea at Sapphire Lounge Bar",
    summary:
      "A Christmas Day afternoon tea with children's entertainment and a visit from Santa.",
    status: "upcoming",
    audience: "family",
    cost: "£17.50-£35",
    sortDate: "2026-12-25",
    startLabel: "25 December 2026, 14:30-17:00",
    venue: "Sapphire Lounge Bar, Sunborn Gibraltar",
    ageLabel: "Families; children ages 0-12",
    sourceName: "visitgibraltar.gi",
    sourceUrl:
      "https://www.visitgibraltar.gi/index.php/events/Christmas-Day-Afternoon-Tea-Sapphire-Lounge-Bar",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 30 November 2026 from Visit Gibraltar's live event listing. Christmas Day afternoon tea at the Sapphire Lounge Bar runs from 2:30pm to 5pm and includes children's entertainment in the Aurora Ballroom and a Santa visit. It costs £35 per adult, including a glass of cava, and £17.50 per child aged 0-12.",
  },
  {
    slug: "sunborn-christmas-day-barbary-lunch-2026",
    title: "Christmas Day Lunch at Barbary Restaurant & Bar",
    summary:
      "A Christmas Day buffet lunch with children's entertainment and a visit from Santa.",
    status: "upcoming",
    audience: "family",
    cost: "£42-£85; under-4s eat free",
    sortDate: "2026-12-25",
    startLabel: "25 December 2026, 13:00-16:00",
    venue: "Barbary Restaurant & Bar, Sunborn Gibraltar",
    ageLabel: "Families; children under 4 eat free",
    sourceName: "visitgibraltar.gi",
    sourceUrl:
      "https://www.visitgibraltar.gi/index.php/events/Christmas-Day-Lunch-at-Barbary-Restaurant",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 30 November 2026 from Visit Gibraltar's live event listing. The Christmas Day buffet at Barbary Restaurant & Bar runs from 1pm to 4pm, with a carving station, children's entertainment in the Aurora Ballroom and a Santa visit. It costs £85 per adult and £42 per child aged 4-12; children under 4 eat free.",
  },
  {
    slug: "gibraltar-new-years-celebrations-2026",
    title: "Gibraltar New Year's Celebrations",
    summary:
      "Gibraltar's official community celebration to welcome 2027, with DJs, live music, fireworks and a midnight countdown.",
    status: "upcoming",
    audience: "family",
    cost: "See organiser",
    sortDate: "2026-12-31",
    endDate: "2027-01-01",
    startLabel: "31 December 2026, 14:00-18:00 and 22:30-03:00",
    venue: "Casemates Square",
    ageLabel: "All ages",
    sourceName: "gibraltar.gov.gi",
    sourceUrl:
      "https://www.gibraltar.gov.gi/press-releases/gibraltar-gets-ready-to-welcome-2027-with-new-years-eve-celebrations-at-casemates-square-9512026-12646",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 3 December 2026 from HM Government's official announcement. The afternoon programme at Casemates Square runs from 2pm to 6pm with DJs Nate, Johnny Harper and Michael Crome. Live music and entertainment resume from 10:30pm until 3am, with NY Collective, DJ Jonathan Collado, fireworks and a midnight countdown hosted by James Neish and Miss Gibraltar, Janelle Ticknell-Smith.",
  },
  {
    slug: "three-kings-cavalcade-2027",
    title: "Three Kings’ Cavalcade",
    summary:
      "Gibraltar’s annual parade welcomes floats and walking groups for a community celebration enjoyed by all ages.",
    status: "upcoming",
    audience: "family",
    cost: "See organiser",
    sortDate: "2027-01-05",
    startLabel: "5 January 2027",
    venue: "Gibraltar; route to be announced",
    ageLabel: "All ages",
    sourceName: "culture.gi",
    sourceUrl:
      "https://www.culture.gi/events/event/three-kings-cavalcade/",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 1 October 2026 from Gibraltar Cultural Services' live calendar feed and announcement. The parade is confirmed for 5 January 2027; a start time and route are not yet published.",
  },
  {
    slug: "camelot-the-pantomime-2027",
    title: "Camelot the Pantomime",
    summary:
      "A lively, audience-participation pantomime of songs, silliness and adventure in Camelot.",
    status: "upcoming",
    audience: "family",
    cost: "£10-£12",
    eventDates: [
      { sortDate: "2027-01-21", startLabel: "21 January 2027, 19:30" },
      { sortDate: "2027-01-22", startLabel: "22 January 2027, 19:30" },
      { sortDate: "2027-01-23", startLabel: "23 January 2027, 14:30" },
      { sortDate: "2027-01-23", startLabel: "23 January 2027, 19:30" },
      { sortDate: "2027-01-24", startLabel: "24 January 2027, 14:30" },
      { sortDate: "2027-01-28", startLabel: "28 January 2027, 19:30" },
      { sortDate: "2027-01-29", startLabel: "29 January 2027, 19:30" },
      { sortDate: "2027-01-30", startLabel: "30 January 2027, 14:30" },
      { sortDate: "2027-01-30", startLabel: "30 January 2027, 19:30" },
    ],
    endDate: "2027-01-30",
    sortDate: "2027-01-21",
    startLabel: "21-30 January 2027; selected afternoons and evenings",
    venue: "Inces Hall Theatre",
    ageLabel: "All ages",
    sourceName: "buytickets.gi",
    sourceUrl: "https://www.buytickets.gi/events/camelot-the-pantomime-1420",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 30 November 2026 from the live BuyTickets listing. Theatre Makers' pantomime runs across nine performances from 21 to 30 January and is suitable for all ages. Booster seats are available at the door on a first-come basis, and lifts are available for reduced-mobility and wheelchair users.",
  },
  {
    slug: "young-artist-competition-exhibition-2027",
    title: "Young Artist Competition 2027 Exhibition",
    summary:
      "An exhibition of original work from Gibraltar's annual competition for school-age and young artists.",
    status: "upcoming",
    audience: "teens",
    cost: "Free; see organiser for competition entry details",
    endDate: "2027-03-05",
    sortDate: "2027-02-23",
    startLabel: "23 February-5 March 2027",
    venue: "GEMA Art Gallery",
    ageLabel: "Entrants: Years 9-13 and young artists up to age 24",
    sourceName: "gibraltar.gov.gi",
    sourceUrl:
      "https://www.gibraltar.gov.gi/press-releases/the-young-artist-competition-2027-8602026-12545",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 6 November 2026 from HM Government of Gibraltar's official announcement. The competition is open to Gibraltar residents in school Years 9-13 and young Gibraltarian artists up to 24; submitted work will be exhibited at GEMA Art Gallery from 23 February to 5 March 2027. Entry forms are available from Gibraltar Cultural Services, with works handed in 8-10 February.",
  },
  {
    slug: "med-steps-5-challenge-2027",
    title: "Med Steps 5 Challenge",
    summary:
      "A community fundraising challenge on the Mediterranean Steps for individuals, families, friends and teams, supporting the Gibraltar Society for Cancer Relief.",
    status: "upcoming",
    audience: "family",
    cost: "£25",
    sortDate: "2027-05-08",
    startLabel: "8 May 2027, 09:00",
    venue: "Mediterranean Steps",
    ageLabel: "Families; under-16s must be accompanied by an adult",
    sourceName: "buytickets.gi",
    sourceUrl:
      "https://www.buytickets.gi/events/med-steps-5-challenge-1326",
    imageUrl: "/blog/default-cover.svg",
    note:
      "Verified on 11 November 2026 from the live BuyTickets listing. The community fundraising challenge starts at 9am on Saturday 8 May 2027 on the Mediterranean Steps and welcomes individuals, families, friends and teams. Participants under 16 must be accompanied by an appropriate adult; proceeds support the Gibraltar Society for Cancer Relief.",
  },
];

export const forMumsItems: MumsItem[] = [
  {
    slug: "post-natal-pilates",
    title: "Post Natal Pilates",
    summary:
      "A weekly Corelife Baby postnatal Pilates class focused on core recovery, strength, and mindful movement for mums.",
    schedule: "Every Tuesday 12:00pm",
    venue: "See organiser page",
    sourceName: "Corelife Baby",
    sourceUrl: "https://www.corelifebyc.com/",
    relatedClubSlug: "post-natal-pilates",
  },
  {
    slug: "corelife-baby-sensory-coffee-morning",
    title: "Baby Sensory & Coffee Morning",
    summary:
      "A weekly Corelife Baby session with music, sensory play, and a more relaxed morning chat for mums and babies.",
    schedule: "Every Monday 11:15am",
    venue: "See organiser page",
    sourceName: "Corelife Baby",
    sourceUrl: "https://www.corelifebyc.com/",
    relatedClubSlug: "post-natal-pilates",
  },
  {
    slug: "corelife-baby-mummy-fitness",
    title: "Mummy Fitness",
    summary:
      "A weekly low-impact postnatal fitness and community training session through Corelife Baby.",
    schedule: "Every Thursday 11:45am",
    venue: "See organiser page",
    sourceName: "Corelife Baby",
    sourceUrl: "https://www.corelifebyc.com/",
    relatedClubSlug: "post-natal-pilates",
  },
  {
    slug: "corelife-baby-massage-workshop",
    title: "Baby Massage Workshop",
    summary:
      "A weekly specialist-led baby bonding workshop through Corelife Baby.",
    schedule: "Every Friday 11:00am",
    venue: "See organiser page",
    sourceName: "Corelife Baby",
    sourceUrl: "https://www.corelifebyc.com/",
    relatedClubSlug: "post-natal-pilates",
  },
  {
    slug: "breastfeeding-support-group",
    title: "Breastfeeding Support Group",
    summary:
      "A weekly term-time support group for mums looking for infant-feeding support and a regular meet-up with others in the same stage.",
    schedule: "Every Monday 10:00-11:00 during term time",
    venue: "Integral Yoga Centre, Town Range",
    sourceName: "Infant Feeding Matters",
    sourceUrl: "https://www.instagram.com/infant_feeding_matters/",
    relatedClubSlug: "breastfeeding-support-group",
    excludedDates: ["2026-04-06"],
  },
];

export interface ClubUpcomingItem {
  slug: string;
  title: string;
  sortDate: string;
  startLabel: string;
  venue: string;
  sourceUrl: string;
}

export function getUpcomingEventsForClub(clubSlug: string): ClubUpcomingItem[] {
  const today = getTodayDateKey();
  const eventMatches: ClubUpcomingItem[] = childFriendlyEvents
    .filter(
      (event) =>
        event.status === "upcoming" &&
        event.relatedClubSlugs?.includes(clubSlug) &&
        (event.endDate ?? event.sortDate) >= today
    )
    .map((event) => ({
      slug: event.slug,
      title: event.title,
      sortDate: event.sortDate,
      startLabel: event.startLabel,
      venue: event.venue,
      sourceUrl: event.sourceUrl,
    }));

  const mumsMatches = forMumsItems
    .filter((item) => item.relatedClubSlug === clubSlug)
    .flatMap((item) => expandUpcomingMumsInstances(item, 5));

  return [...eventMatches, ...mumsMatches].sort((a, b) =>
    a.sortDate.localeCompare(b.sortDate)
  );
}

function expandUpcomingMumsInstances(
  item: MumsItem,
  limit: number
): ClubUpcomingItem[] {
  const weekdays = inferWeekdays(item.schedule);
  if (weekdays.length === 0) return [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = addMonths(today, 2);
  const items: ClubUpcomingItem[] = [];

  for (
    let cursor = new Date(today);
    cursor <= end && items.length < limit;
    cursor = addDays(cursor, 1)
  ) {
    const dateKey = toDateKey(cursor);

    if (
      weekdays.includes(cursor.getDay()) &&
      !item.excludedDates?.includes(dateKey)
    ) {
      items.push({
        slug: `${item.slug}-${dateKey}`,
        title: item.title,
        sortDate: dateKey,
        startLabel: `${formatDateLabel(cursor)}, ${inferTimeLabel(item.schedule) ?? item.schedule}`,
        venue: item.venue,
        sourceUrl: item.sourceUrl,
      });
    }
  }

  return items;
}

function inferWeekdays(schedule: string) {
  const text = schedule.toLowerCase();
  const weekdays = new Set<number>();

  if (text.includes("monday to friday")) {
    [1, 2, 3, 4, 5].forEach((day) => weekdays.add(day));
  }

  const patterns: Array<[RegExp, number]> = [
    [/mondays?|monday/g, 1],
    [/tuesdays?|tuesday/g, 2],
    [/wednesdays?|wednesday/g, 3],
    [/thursdays?|thursday/g, 4],
    [/fridays?|friday/g, 5],
    [/saturdays?|saturday/g, 6],
    [/sundays?|sunday/g, 0],
  ];

  patterns.forEach(([pattern, day]) => {
    if (pattern.test(text)) weekdays.add(day);
  });

  return Array.from(weekdays).sort((a, b) => a - b);
}

function inferTimeLabel(schedule: string) {
  const match = schedule.match(
    /\b\d{1,2}(?::\d{2})?\s?(?:am|pm)\b(?:\s*-\s*\d{1,2}(?::\d{2})?\s?(?:am|pm)\b)?/i
  );
  return match?.[0];
}

function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function addMonths(date: Date, months: number) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

function toDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDateLabel(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Gibraltar",
  }).format(date);
}

function getTodayDateKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Gibraltar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
