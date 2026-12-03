import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TicketTypeSchema = v.pipe(
  v.picklist(['event', 'general']),
  v.description(
    'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
  ),
  v.metadata({ examples: ['event'] }),
)

export type TicketType = v.InferOutput<typeof TicketTypeSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2023-10-29'] }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.email()),
  v.description('Email address for ticket purchaser.'),
  v.metadata({ examples: ['museum-lover@example.com'] }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const TicketIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Unique identifier for museum ticket. Generated when purchased.'),
  v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
)

export type TicketId = v.InferOutput<typeof TicketIdSchema>

export const EventIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Identifier for a special event.'),
  v.metadata({ examples: ['3be6453c-03eb-4357-ae5a-984a0e574a54'] }),
)

export type EventId = v.InferOutput<typeof EventIdSchema>

export const TicketSchema = v.pipe(
  v.object({
    ticketId: v.optional(TicketIdSchema),
    ticketDate: v.pipe(
      DateSchema,
      v.description('Date when this ticket can be used for museum entry.'),
    ),
    ticketType: TicketTypeSchema,
    eventId: v.optional(
      v.pipe(
        EventIdSchema,
        v.description(
          "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
        ),
      ),
    ),
  }),
  v.description('Ticket for museum entry, can be general admission or special event.'),
)

export type Ticket = v.InferOutput<typeof TicketSchema>

export const BuyMuseumTicketsSchema = v.pipe(
  v.intersect([v.partial(v.object({ email: EmailSchema })), TicketSchema]),
  v.description('Data to purchase a ticket.'),
)

export type BuyMuseumTickets = v.InferOutput<typeof BuyMuseumTicketsSchema>

export const TicketMessageSchema = v.pipe(
  v.string(),
  v.description('Confirmation message after a ticket purchase.'),
  v.metadata({ examples: ['Museum general entry ticket purchased'] }),
)

export type TicketMessage = v.InferOutput<typeof TicketMessageSchema>

export const TicketConfirmationSchema = v.pipe(
  v.string(),
  v.description('Unique confirmation code used to verify ticket purchase.'),
  v.metadata({ examples: ['ticket-event-a98c8f-7eb12'] }),
)

export type TicketConfirmation = v.InferOutput<typeof TicketConfirmationSchema>

export const MuseumTicketsConfirmationSchema = v.pipe(
  v.intersect([
    TicketSchema,
    v.object({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }),
  ]),
  v.description('Details for a museum ticket after a successful purchase.'),
)

export type MuseumTicketsConfirmation = v.InferOutput<typeof MuseumTicketsConfirmationSchema>

export const TicketCodeImageSchema = v.pipe(
  v.file(),
  v.description('Image of a ticket with a QR code used for museum or event entry.'),
)

export type TicketCodeImage = v.InferOutput<typeof TicketCodeImageSchema>

export const MuseumDailyHoursSchema = v.pipe(
  v.object({
    date: v.pipe(
      DateSchema,
      v.description('Date the operating hours apply to.'),
      v.metadata({ examples: ['2024-12-31'] }),
    ),
    timeOpen: v.pipe(
      v.pipe(v.string(), v.regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)),
      v.description(
        'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
      ),
      v.metadata({ examples: ['09:00'] }),
    ),
    timeClose: v.pipe(
      v.pipe(v.string(), v.regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)),
      v.description(
        'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
      ),
      v.metadata({ examples: ['18:00'] }),
    ),
  }),
  v.description('Daily operating hours for the museum.'),
)

export type MuseumDailyHours = v.InferOutput<typeof MuseumDailyHoursSchema>

export const MuseumHoursSchema = v.pipe(
  v.array(MuseumDailyHoursSchema),
  v.description('List of museum operating hours for a date range.'),
)

export type MuseumHours = v.InferOutput<typeof MuseumHoursSchema>

export const EventNameSchema = v.pipe(
  v.string(),
  v.description('Name of the special event.'),
  v.metadata({ examples: ['Pirate Coding Workshop'] }),
)

export type EventName = v.InferOutput<typeof EventNameSchema>

export const EventLocationSchema = v.pipe(
  v.string(),
  v.description('Location where the special event is held.'),
  v.metadata({ examples: ['Computer Room'] }),
)

export type EventLocation = v.InferOutput<typeof EventLocationSchema>

export const EventDescriptionSchema = v.pipe(
  v.string(),
  v.description('Description of the special event.'),
  v.metadata({
    examples: [
      'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
    ],
  }),
)

export type EventDescription = v.InferOutput<typeof EventDescriptionSchema>

export const EventDatesSchema = v.pipe(
  v.array(DateSchema),
  v.description('List of planned dates for the special event.'),
)

export type EventDates = v.InferOutput<typeof EventDatesSchema>

export const EventPriceSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.description('Price of a ticket for the special event.'),
  v.metadata({ examples: [25] }),
)

export type EventPrice = v.InferOutput<typeof EventPriceSchema>

export const SpecialEventFieldsSchema = v.partial(
  v.object({
    name: EventNameSchema,
    location: EventLocationSchema,
    eventDescription: EventDescriptionSchema,
    dates: EventDatesSchema,
    price: EventPriceSchema,
  }),
)

export type SpecialEventFields = v.InferOutput<typeof SpecialEventFieldsSchema>

export const SpecialEventSchema = v.object({
  eventId: v.optional(EventIdSchema),
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export type SpecialEvent = v.InferOutput<typeof SpecialEventSchema>

export const SpecialEventCollectionSchema = v.pipe(
  v.array(SpecialEventSchema),
  v.description('List of upcoming special events.'),
)

export type SpecialEventCollection = v.InferOutput<typeof SpecialEventCollectionSchema>

export const ErrorSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['object'] })),
    title: v.pipe(v.string(), v.metadata({ examples: ['Validation failed'] })),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PaginationPageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '1',
  ),
  v.metadata({ examples: [2], default: 1 }),
)
export const PaginationLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', maximum: 30 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.maxValue(30),
    ),
    '10',
  ),
  v.metadata({ examples: [15], default: 10 }),
)
export const EventIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
)
export const StartDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2023-02-23'] }),
)
export const EndDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2023-04-18'] }),
)
export const TicketIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
)

export const MuseumPlaceholderAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const BadRequestResponse = {
  description: 'Bad request.',
  content: { 'application/problem+json': { schema: ErrorSchema } },
}
export const NotFoundResponse = {
  description: 'Not found.',
  content: { 'application/problem+json': { schema: ErrorSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized.',
  content: { 'application/problem+json': { schema: ErrorSchema } },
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

export const getMuseumHoursHandler = defineHandler({
  query: v.object({
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-02-23'] }),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [2], default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(30),
        ),
        '10',
      ),
      v.metadata({ examples: [15], default: 10 }),
    ),
  }),
  response: MuseumHoursSchema,
})

export const getSpecialEventsHandler = defineHandler({
  query: v.object({
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-02-23'] }),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-04-18'] }),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [2], default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(30),
        ),
        '10',
      ),
      v.metadata({ examples: [15], default: 10 }),
    ),
  }),
  response: SpecialEventCollectionSchema,
})

export const postSpecialEventsHandler = defineHandler({
  json: SpecialEventSchema,
  response: SpecialEventSchema,
})

export const getSpecialEventsEventIdHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
    ),
  }),
  response: SpecialEventSchema,
})

export const deleteSpecialEventsEventIdHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
    ),
  }),
})

export const patchSpecialEventsEventIdHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
    ),
  }),
  json: SpecialEventFieldsSchema,
  response: SpecialEventSchema,
})

export const postTicketsHandler = defineHandler({
  json: BuyMuseumTicketsSchema,
  response: MuseumTicketsConfirmationSchema,
})

export const getTicketsTicketIdQrHandler = defineHandler({
  param: v.object({
    ticketId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
    ),
  }),
})
