import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TicketTypeSchema = z
  .enum(['event', 'general'])
  .meta({
    description:
      'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
    examples: ['event'],
  })

export type TicketType = z.infer<typeof TicketTypeSchema>

export const DateSchema = z.iso.date().meta({ examples: ['2023-10-29'] })

export type Date = z.infer<typeof DateSchema>

export const EmailSchema = z
  .email()
  .meta({
    description: 'Email address for ticket purchaser.',
    examples: ['museum-lover@example.com'],
  })

export type Email = z.infer<typeof EmailSchema>

export const TicketIdSchema = z
  .uuid()
  .meta({
    description: 'Unique identifier for museum ticket. Generated when purchased.',
    examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
  })

export type TicketId = z.infer<typeof TicketIdSchema>

export const EventIdSchema = z
  .uuid()
  .meta({
    description: 'Identifier for a special event.',
    examples: ['3be6453c-03eb-4357-ae5a-984a0e574a54'],
  })

export type EventId = z.infer<typeof EventIdSchema>

export const TicketSchema = z
  .object({
    ticketId: TicketIdSchema.exactOptional(),
    ticketDate: DateSchema.meta({
      description: 'Date when this ticket can be used for museum entry.',
    }),
    ticketType: TicketTypeSchema,
    eventId: EventIdSchema.meta({
      description:
        "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
    }).exactOptional(),
  })
  .meta({ description: 'Ticket for museum entry, can be general admission or special event.' })

export type Ticket = z.infer<typeof TicketSchema>

export const BuyMuseumTicketsSchema = z
  .intersection(z.object({ email: EmailSchema.exactOptional() }), TicketSchema)
  .meta({ description: 'Data to purchase a ticket.' })

export type BuyMuseumTickets = z.infer<typeof BuyMuseumTicketsSchema>

export const TicketMessageSchema = z
  .string()
  .meta({
    description: 'Confirmation message after a ticket purchase.',
    examples: ['Museum general entry ticket purchased'],
  })

export type TicketMessage = z.infer<typeof TicketMessageSchema>

export const TicketConfirmationSchema = z
  .string()
  .meta({
    description: 'Unique confirmation code used to verify ticket purchase.',
    examples: ['ticket-event-a98c8f-7eb12'],
  })

export type TicketConfirmation = z.infer<typeof TicketConfirmationSchema>

export const MuseumTicketsConfirmationSchema = z
  .intersection(
    TicketSchema,
    z.object({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }),
  )
  .meta({ description: 'Details for a museum ticket after a successful purchase.' })

export type MuseumTicketsConfirmation = z.infer<typeof MuseumTicketsConfirmationSchema>

export const TicketCodeImageSchema = z
  .file()
  .meta({ description: 'Image of a ticket with a QR code used for museum or event entry.' })

export type TicketCodeImage = z.infer<typeof TicketCodeImageSchema>

export const MuseumDailyHoursSchema = z
  .object({
    date: DateSchema.meta({
      description: 'Date the operating hours apply to.',
      examples: ['2024-12-31'],
    }),
    timeOpen: z
      .string()
      .regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)
      .meta({
        description:
          'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
        examples: ['09:00'],
      }),
    timeClose: z
      .string()
      .regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)
      .meta({
        description:
          'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
        examples: ['18:00'],
      }),
  })
  .meta({ description: 'Daily operating hours for the museum.' })

export type MuseumDailyHours = z.infer<typeof MuseumDailyHoursSchema>

export const MuseumHoursSchema = z
  .array(MuseumDailyHoursSchema)
  .meta({ description: 'List of museum operating hours for a date range.' })

export type MuseumHours = z.infer<typeof MuseumHoursSchema>

export const EventNameSchema = z
  .string()
  .meta({ description: 'Name of the special event.', examples: ['Pirate Coding Workshop'] })

export type EventName = z.infer<typeof EventNameSchema>

export const EventLocationSchema = z
  .string()
  .meta({ description: 'Location where the special event is held.', examples: ['Computer Room'] })

export type EventLocation = z.infer<typeof EventLocationSchema>

export const EventDescriptionSchema = z
  .string()
  .meta({
    description: 'Description of the special event.',
    examples: [
      'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
    ],
  })

export type EventDescription = z.infer<typeof EventDescriptionSchema>

export const EventDatesSchema = z
  .array(DateSchema)
  .meta({ description: 'List of planned dates for the special event.' })

export type EventDates = z.infer<typeof EventDatesSchema>

export const EventPriceSchema = z
  .float32()
  .meta({ description: 'Price of a ticket for the special event.', examples: [25] })

export type EventPrice = z.infer<typeof EventPriceSchema>

export const SpecialEventFieldsSchema = z.object({
  name: EventNameSchema.exactOptional(),
  location: EventLocationSchema.exactOptional(),
  eventDescription: EventDescriptionSchema.exactOptional(),
  dates: EventDatesSchema.exactOptional(),
  price: EventPriceSchema.exactOptional(),
})

export type SpecialEventFields = z.infer<typeof SpecialEventFieldsSchema>

export const SpecialEventSchema = z.object({
  eventId: EventIdSchema.exactOptional(),
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export type SpecialEvent = z.infer<typeof SpecialEventSchema>

export const SpecialEventCollectionSchema = z
  .array(SpecialEventSchema)
  .meta({ description: 'List of upcoming special events.' })

export type SpecialEventCollection = z.infer<typeof SpecialEventCollectionSchema>

export const ErrorSchema = z.object({
  type: z
    .string()
    .meta({ examples: ['object'] })
    .exactOptional(),
  title: z
    .string()
    .meta({ examples: ['Validation failed'] })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const PaginationPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(1)
  .meta({ examples: [2] })
export const PaginationLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().max(30),
  )
  .default(10)
  .meta({ examples: [15] })
export const EventIdParamsSchema = z
  .uuid()
  .meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] })
export const StartDateParamsSchema = z.iso.date().meta({ examples: ['2023-02-23'] })
export const EndDateParamsSchema = z.iso.date().meta({ examples: ['2023-04-18'] })
export const TicketIdParamsSchema = z
  .uuid()
  .meta({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] })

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
  query: z.object({
    startDate: z.iso
      .date()
      .meta({ examples: ['2023-02-23'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(30),
      )
      .default(10)
      .meta({ examples: [15] })
      .exactOptional(),
  }),
  response: MuseumHoursSchema,
})

export const getSpecialEventsHandler = defineHandler({
  query: z.object({
    startDate: z.iso
      .date()
      .meta({ examples: ['2023-02-23'] })
      .exactOptional(),
    endDate: z.iso
      .date()
      .meta({ examples: ['2023-04-18'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(30),
      )
      .default(10)
      .meta({ examples: [15] })
      .exactOptional(),
  }),
  response: SpecialEventCollectionSchema,
})

export const postSpecialEventsHandler = defineHandler({
  json: SpecialEventSchema,
  response: SpecialEventSchema,
})

export const getSpecialEventsEventIdHandler = defineHandler({
  param: z.object({
    eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
  }),
  response: SpecialEventSchema,
})

export const deleteSpecialEventsEventIdHandler = defineHandler({
  param: z.object({
    eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
  }),
})

export const patchSpecialEventsEventIdHandler = defineHandler({
  param: z.object({
    eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
  }),
  json: SpecialEventFieldsSchema,
  response: SpecialEventSchema,
})

export const postTicketsHandler = defineHandler({
  json: BuyMuseumTicketsSchema,
  response: MuseumTicketsConfirmationSchema,
})

export const getTicketsTicketIdQrHandler = defineHandler({
  param: z.object({
    ticketId: z.uuid().meta({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
  }),
})
