import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const TicketTypeSchema = Type.Union([Type.Literal('event'), Type.Literal('general')], {
  ref: 'TicketType',
  description:
    'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
  examples: ['event'],
})

export type TicketType = Static<typeof TicketTypeSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date', examples: ['2023-10-29'] })

export type Date = Static<typeof DateSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  format: 'email',
  description: 'Email address for ticket purchaser.',
  examples: ['museum-lover@example.com'],
})

export type Email = Static<typeof EmailSchema>

export const TicketIdSchema = Type.String({
  ref: 'TicketId',
  format: 'uuid',
  description: 'Unique identifier for museum ticket. Generated when purchased.',
  examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
})

export type TicketId = Static<typeof TicketIdSchema>

export const EventIdSchema = Type.String({
  ref: 'EventId',
  format: 'uuid',
  description: 'Identifier for a special event.',
  examples: ['3be6453c-03eb-4357-ae5a-984a0e574a54'],
})

export type EventId = Static<typeof EventIdSchema>

export const TicketSchema = Type.Object(
  {
    ticketId: Type.Optional(TicketIdSchema),
    ticketDate: DateSchema,
    ticketType: TicketTypeSchema,
    eventId: Type.Optional(EventIdSchema),
  },
  {
    ref: 'Ticket',
    description: 'Ticket for museum entry, can be general admission or special event.',
  },
)

export type Ticket = Static<typeof TicketSchema>

export const BuyMuseumTicketsSchema = Type.Intersect(
  [Type.Object({ email: Type.Optional(EmailSchema) }), TicketSchema],
  { ref: 'BuyMuseumTickets', description: 'Data to purchase a ticket.' },
)

export type BuyMuseumTickets = Static<typeof BuyMuseumTicketsSchema>

export const TicketMessageSchema = Type.String({
  ref: 'TicketMessage',
  description: 'Confirmation message after a ticket purchase.',
  examples: ['Museum general entry ticket purchased'],
})

export type TicketMessage = Static<typeof TicketMessageSchema>

export const TicketConfirmationSchema = Type.String({
  ref: 'TicketConfirmation',
  description: 'Unique confirmation code used to verify ticket purchase.',
  examples: ['ticket-event-a98c8f-7eb12'],
})

export type TicketConfirmation = Static<typeof TicketConfirmationSchema>

export const MuseumTicketsConfirmationSchema = Type.Intersect(
  [
    TicketSchema,
    Type.Object({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }),
  ],
  {
    ref: 'MuseumTicketsConfirmation',
    description: 'Details for a museum ticket after a successful purchase.',
  },
)

export type MuseumTicketsConfirmation = Static<typeof MuseumTicketsConfirmationSchema>

export const TicketCodeImageSchema = Type.String({
  ref: 'TicketCodeImage',
  description: 'Image of a ticket with a QR code used for museum or event entry.',
})

export type TicketCodeImage = Static<typeof TicketCodeImageSchema>

export const MuseumDailyHoursSchema = Type.Object(
  {
    date: DateSchema,
    timeOpen: Type.String({
      pattern: '^([01]\\d|2[0-3]):?([0-5]\\d)$',
      description: 'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
      examples: ['09:00'],
    }),
    timeClose: Type.String({
      pattern: '^([01]\\d|2[0-3]):?([0-5]\\d)$',
      description: 'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
      examples: ['18:00'],
    }),
  },
  { ref: 'MuseumDailyHours', description: 'Daily operating hours for the museum.' },
)

export type MuseumDailyHours = Static<typeof MuseumDailyHoursSchema>

export const MuseumHoursSchema = Type.Array(MuseumDailyHoursSchema, {
  ref: 'MuseumHours',
  description: 'List of museum operating hours for a date range.',
})

export type MuseumHours = Static<typeof MuseumHoursSchema>

export const EventNameSchema = Type.String({
  ref: 'EventName',
  description: 'Name of the special event.',
  examples: ['Pirate Coding Workshop'],
})

export type EventName = Static<typeof EventNameSchema>

export const EventLocationSchema = Type.String({
  ref: 'EventLocation',
  description: 'Location where the special event is held.',
  examples: ['Computer Room'],
})

export type EventLocation = Static<typeof EventLocationSchema>

export const EventDescriptionSchema = Type.String({
  ref: 'EventDescription',
  description: 'Description of the special event.',
  examples: [
    'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
  ],
})

export type EventDescription = Static<typeof EventDescriptionSchema>

export const EventDatesSchema = Type.Array(DateSchema, {
  ref: 'EventDates',
  description: 'List of planned dates for the special event.',
})

export type EventDates = Static<typeof EventDatesSchema>

export const EventPriceSchema = Type.Number({
  ref: 'EventPrice',
  description: 'Price of a ticket for the special event.',
  examples: [25],
})

export type EventPrice = Static<typeof EventPriceSchema>

export const SpecialEventFieldsSchema = Type.Object(
  {
    name: Type.Optional(EventNameSchema),
    location: Type.Optional(EventLocationSchema),
    eventDescription: Type.Optional(EventDescriptionSchema),
    dates: Type.Optional(EventDatesSchema),
    price: Type.Optional(EventPriceSchema),
  },
  { ref: 'SpecialEventFields' },
)

export type SpecialEventFields = Static<typeof SpecialEventFieldsSchema>

export const SpecialEventSchema = Type.Object(
  {
    eventId: Type.Optional(EventIdSchema),
    name: EventNameSchema,
    location: EventLocationSchema,
    eventDescription: EventDescriptionSchema,
    dates: EventDatesSchema,
    price: EventPriceSchema,
  },
  { ref: 'SpecialEvent' },
)

export type SpecialEvent = Static<typeof SpecialEventSchema>

export const SpecialEventCollectionSchema = Type.Array(SpecialEventSchema, {
  ref: 'SpecialEventCollection',
  description: 'List of upcoming special events.',
})

export type SpecialEventCollection = Static<typeof SpecialEventCollectionSchema>

export const ErrorSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['object'] })),
    title: Type.Optional(Type.String({ examples: ['Validation failed'] })),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const PaginationPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PaginationLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 30,
          () => 'must be <= 30',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const EventIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
  ),
)
export const StartDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2023-02-23'] })),
)
export const EndDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2023-04-18'] })),
)
export const TicketIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
  ),
)

export const MuseumPlaceholderAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const BadRequestResponse = {
  description: 'Bad request.',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const NotFoundResponse = {
  description: 'Not found.',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized.',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
