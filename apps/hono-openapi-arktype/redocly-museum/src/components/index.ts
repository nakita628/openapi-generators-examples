import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TicketTypeSchema = type("'event' | 'general'")
  .describe(
    'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
  )
  .configure({ ref: 'TicketType' })

export type TicketType = typeof TicketTypeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const EmailSchema = type('string.email')
  .describe('Email address for ticket purchaser.')
  .configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const TicketIdSchema = type('string.uuid')
  .describe('Unique identifier for museum ticket. Generated when purchased.')
  .configure({ ref: 'TicketId' })

export type TicketId = typeof TicketIdSchema.infer

export const EventIdSchema = type('string.uuid')
  .describe('Identifier for a special event.')
  .configure({ ref: 'EventId' })

export type EventId = typeof EventIdSchema.infer

export const TicketSchema = type({
  'ticketId?': TicketIdSchema,
  ticketDate: DateSchema.describe('Date when this ticket can be used for museum entry.'),
  ticketType: TicketTypeSchema,
  'eventId?': EventIdSchema.describe(
    "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
  ),
})
  .describe('Ticket for museum entry, can be general admission or special event.')
  .configure({ ref: 'Ticket' })

export type Ticket = typeof TicketSchema.infer

export const BuyMuseumTicketsSchema = type(type({ 'email?': EmailSchema }))
  .and(TicketSchema)
  .describe('Data to purchase a ticket.')
  .configure({ ref: 'BuyMuseumTickets' })

export type BuyMuseumTickets = typeof BuyMuseumTicketsSchema.infer

export const TicketMessageSchema = type('string')
  .describe('Confirmation message after a ticket purchase.')
  .configure({ ref: 'TicketMessage' })

export type TicketMessage = typeof TicketMessageSchema.infer

export const TicketConfirmationSchema = type('string')
  .describe('Unique confirmation code used to verify ticket purchase.')
  .configure({ ref: 'TicketConfirmation' })

export type TicketConfirmation = typeof TicketConfirmationSchema.infer

export const MuseumTicketsConfirmationSchema = type(TicketSchema)
  .and(type({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }))
  .describe('Details for a museum ticket after a successful purchase.')
  .configure({ ref: 'MuseumTicketsConfirmation' })

export type MuseumTicketsConfirmation = typeof MuseumTicketsConfirmationSchema.infer

export const TicketCodeImageSchema = type('File')
  .describe('Image of a ticket with a QR code used for museum or event entry.')
  .configure({ ref: 'TicketCodeImage' })

export type TicketCodeImage = typeof TicketCodeImageSchema.infer

export const MuseumDailyHoursSchema = type({
  date: DateSchema.describe('Date the operating hours apply to.'),
  timeOpen: type('string')
    .and(/^([01]\d|2[0-3]):?([0-5]\d)$/)
    .describe('Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).'),
  timeClose: type('string')
    .and(/^([01]\d|2[0-3]):?([0-5]\d)$/)
    .describe('Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).'),
})
  .describe('Daily operating hours for the museum.')
  .configure({ ref: 'MuseumDailyHours' })

export type MuseumDailyHours = typeof MuseumDailyHoursSchema.infer

export const MuseumHoursSchema = type(MuseumDailyHoursSchema)
  .array()
  .describe('List of museum operating hours for a date range.')
  .configure({ ref: 'MuseumHours' })

export type MuseumHours = typeof MuseumHoursSchema.infer

export const EventNameSchema = type('string')
  .describe('Name of the special event.')
  .configure({ ref: 'EventName' })

export type EventName = typeof EventNameSchema.infer

export const EventLocationSchema = type('string')
  .describe('Location where the special event is held.')
  .configure({ ref: 'EventLocation' })

export type EventLocation = typeof EventLocationSchema.infer

export const EventDescriptionSchema = type('string')
  .describe('Description of the special event.')
  .configure({ ref: 'EventDescription' })

export type EventDescription = typeof EventDescriptionSchema.infer

export const EventDatesSchema = type(DateSchema)
  .array()
  .describe('List of planned dates for the special event.')
  .configure({ ref: 'EventDates' })

export type EventDates = typeof EventDatesSchema.infer

export const EventPriceSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .describe('Price of a ticket for the special event.')
  .configure({ ref: 'EventPrice' })

export type EventPrice = typeof EventPriceSchema.infer

export const SpecialEventFieldsSchema = type({
  'name?': EventNameSchema,
  'location?': EventLocationSchema,
  'eventDescription?': EventDescriptionSchema,
  'dates?': EventDatesSchema,
  'price?': EventPriceSchema,
}).configure({ ref: 'SpecialEventFields' })

export type SpecialEventFields = typeof SpecialEventFieldsSchema.infer

export const SpecialEventSchema = type({
  'eventId?': EventIdSchema,
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
}).configure({ ref: 'SpecialEvent' })

export type SpecialEvent = typeof SpecialEventSchema.infer

export const SpecialEventCollectionSchema = type(SpecialEventSchema)
  .array()
  .describe('List of upcoming special events.')
  .configure({ ref: 'SpecialEventCollection' })

export type SpecialEventCollection = typeof SpecialEventCollectionSchema.infer

export const ErrorSchema = type({ 'type?': 'string', 'title?': 'string' }).configure({
  ref: 'Error',
})

export type Error = typeof ErrorSchema.infer

export const PaginationPageParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PaginationLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer <= 30'),
)
export const EventIdParamsSchema = resolver(type('string.uuid'))
export const StartDateParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const EndDateParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TicketIdParamsSchema = resolver(type('string.uuid'))

export const MuseumPlaceholderAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const BadRequestResponse = {
  description: 'Bad request.',
  content: { 'application/problem+json': { schema: resolver(ErrorSchema) } },
}
export const NotFoundResponse = {
  description: 'Not found.',
  content: { 'application/problem+json': { schema: resolver(ErrorSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized.',
  content: { 'application/problem+json': { schema: resolver(ErrorSchema) } },
}

export const BuyGeneralTicketsRequestExampleExample = {
  summary: 'General entry ticket',
  value: { ticketType: 'general', ticketDate: '2023-09-07', email: 'todd@example.com' },
}
export const BuyEventTicketsRequestExampleExample = {
  summary: 'Special event ticket',
  value: {
    ticketType: 'event',
    eventId: 'dad4bce8-f5cb-4078-a211-995864315e39',
    ticketDate: '2023-09-05',
    email: 'todd@example.com',
  },
}
export const BuyGeneralTicketsResponseExampleExample = {
  summary: 'General entry ticket',
  value: {
    message: 'Museum general entry ticket purchased',
    ticketId: '382c0820-0530-4f4b-99af-13811ad0f17a',
    ticketType: 'general',
    ticketDate: '2023-09-07',
    confirmationCode: 'ticket-general-e5e5c6-dce78',
  },
}
export const BuyEventTicketsResponseExampleExample = {
  summary: 'Special event ticket',
  value: {
    message: 'Museum special event ticket purchased',
    ticketId: 'b811f723-17b2-44f7-8952-24b03e43d8a9',
    eventName: 'Mermaid Treasure Identification and Analysis',
    ticketType: 'event',
    ticketDate: '2023-09-05',
    confirmationCode: 'ticket-event-9c55eg-8v82a',
  },
}
export const CreateSpecialEventRequestExampleExample = {
  summary: 'Create special event',
  value: {
    name: 'Mermaid Treasure Identification and Analysis',
    location: 'Under the seaaa 🦀 🎶 🌊.',
    eventDescription:
      'Join us as we review and classify a rare collection of 20 thingamabobs, gadgets, gizmos, whoosits, and whatsits, kindly donated by Ariel.',
    dates: ['2023-09-05', '2023-09-08'],
    price: 0,
  },
}
export const CreateSpecialEventResponseExampleExample = {
  summary: 'Special event created',
  value: {
    eventId: 'dad4bce8-f5cb-4078-a211-995864315e39',
    name: 'Mermaid Treasure Identification and Analysis',
    location: 'Under the seaaa 🦀 🎶 🌊.',
    eventDescription:
      'Join us as we review and classify a rare collection of 20 thingamabobs, gadgets, gizmos, whoosits, and whatsits, kindly donated by Ariel.',
    dates: ['2023-09-05', '2023-09-08'],
    price: 30,
  },
}
export const GetSpecialEventResponseExampleExample = {
  summary: 'Get special event',
  value: {
    eventId: '6744a0da-4121-49cd-8479-f8cc20526495',
    name: 'Time Traveler Tea Party',
    location: 'Temporal Tearoom',
    eventDescription: 'Sip tea with important historical figures.',
    dates: ['2023-11-18', '2023-11-25', '2023-12-02'],
    price: 60,
  },
}
export const ListSpecialEventsResponseExampleExample = {
  summary: 'List of special events',
  value: [
    {
      eventId: 'f3e0e76e-e4a8-466e-ab9c-ae36c15b8e97',
      name: 'Sasquatch Ballet',
      location: 'Seattle... probably',
      eventDescription:
        "They're big, they're hairy, but they're also graceful. Come learn how the biggest feet can have the lightest touch.",
      dates: ['2023-12-15', '2023-12-22'],
      price: 40,
    },
    {
      eventId: '2f14374a-9c65-4ee5-94b7-fba66d893483',
      name: 'Solar Telescope Demonstration',
      location: 'Far from the sun.',
      eventDescription: 'Look at the sun without going blind!',
      dates: ['2023-09-07', '2023-09-14'],
      price: 50,
    },
    {
      eventId: '6aaa61ba-b2aa-4868-b803-603dbbf7bfdb',
      name: 'Cook like a Caveman',
      location: 'Fire Pit on East side',
      eventDescription: 'Learn to cook on an open flame.',
      dates: ['2023-11-10', '2023-11-17', '2023-11-24'],
      price: 5,
    },
    {
      eventId: '602b75e1-5696-4ab8-8c7a-f9e13580f910',
      name: 'Underwater Basket Weaving',
      location: 'Rec Center Pool next door.',
      eventDescription: 'Learn to weave baskets underwater.',
      dates: ['2023-09-12', '2023-09-15'],
      price: 15,
    },
    {
      eventId: 'dad4bce8-f5cb-4078-a211-995864315e39',
      name: 'Mermaid Treasure Identification and Analysis',
      location: 'Room Sea-12',
      eventDescription:
        'Join us as we review and classify a rare collection of 20 thingamabobs, gadgets, gizmos, whoosits, and whatsits — kindly donated by Ariel.',
      dates: ['2023-09-05', '2023-09-08'],
      price: 30,
    },
    {
      eventId: '6744a0da-4121-49cd-8479-f8cc20526495',
      name: 'Time Traveler Tea Party',
      location: 'Temporal Tearoom',
      eventDescription: 'Sip tea with important historical figures.',
      dates: ['2023-11-18', '2023-11-25', '2023-12-02'],
      price: 60,
    },
    {
      eventId: '3be6453c-03eb-4357-ae5a-984a0e574a54',
      name: 'Pirate Coding Workshop',
      location: 'Computer Room',
      eventDescription:
        'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
      dates: ['2023-10-29', '2023-10-30', '2023-10-31'],
      price: 45,
    },
    {
      eventId: '9d90d29a-2af5-4206-97d9-9ea9ceadcb78',
      name: 'Llama Street Art Through the Ages',
      location: 'Auditorium',
      eventDescription: "Llama street art?! Alpaca my bags -- let's go!",
      dates: ['2023-10-29', '2023-10-30', '2023-10-31'],
      price: 45,
    },
    {
      eventId: 'a3c7b2c4-b5fb-4ef7-9322-00a919864957',
      name: 'The Great Parrot Debate',
      location: 'Outdoor Amphitheatre',
      eventDescription: 'See leading parrot minds discuss important geopolitical issues.',
      dates: ['2023-11-03', '2023-11-10'],
      price: 35,
    },
    {
      eventId: 'b92d46b7-4c5d-422b-87a5-287767e26f29',
      name: 'Eat a Bunch of Corn',
      location: 'Cafeteria',
      eventDescription: 'We accidentally bought too much corn. Please come eat it.',
      dates: ['2023-11-10', '2023-11-17', '2023-11-24'],
      price: 5,
    },
  ],
}
export const UpdateSpecialEventRequestExampleExample = {
  summary: 'Update special event request',
  value: { location: 'On the beach.', price: 15 },
}
export const UpdateSpecialEventResponseExampleExample = {
  summary: 'Update special event',
  value: {
    eventId: 'dad4bce8-f5cb-4078-a211-995864315e39',
    name: 'Mermaid Treasure Identification and Analysis',
    location: 'On the beach.',
    eventDescription:
      'Join us as we review and classify a rare collection of 20 thingamabobs, gadgets, gizmos, whoosits, and whatsits, kindly donated by Ariel.',
    dates: ['2023-09-05', '2023-09-08'],
    price: 15,
  },
}
export const GetMuseumHoursResponseExampleExample = {
  summary: 'Get hours response',
  value: [
    { date: '2023-09-11', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-12', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-13', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-14', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-15', timeOpen: '10:00', timeClose: '16:00' },
    { date: '2023-09-18', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-19', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-20', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-21', timeOpen: '09:00', timeClose: '18:00' },
    { date: '2023-09-22', timeOpen: '10:00', timeClose: '16:00' },
  ],
}
