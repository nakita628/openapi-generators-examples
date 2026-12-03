import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const TicketTypeSchema = Schema.Literals(['event', 'general']).annotate({
  description:
    'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
  jsonSchemaExamples: ['event'],
})

export type TicketType = Schema.Schema.Type<typeof TicketTypeSchema>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-10-29'] })

export type Date = Schema.Schema.Type<typeof DateSchema>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
).annotate({
  description: 'Email address for ticket purchaser.',
  jsonSchemaExamples: ['museum-lover@example.com'],
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const TicketIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for museum ticket. Generated when purchased.',
  jsonSchemaExamples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
})

export type TicketId = Schema.Schema.Type<typeof TicketIdSchema>

export const EventIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Identifier for a special event.',
  jsonSchemaExamples: ['3be6453c-03eb-4357-ae5a-984a0e574a54'],
})

export type EventId = Schema.Schema.Type<typeof EventIdSchema>

export const TicketSchema = Schema.Struct({
  ticketId: Schema.optionalKey(TicketIdSchema),
  ticketDate: DateSchema.annotate({
    description: 'Date when this ticket can be used for museum entry.',
  }),
  ticketType: TicketTypeSchema,
  eventId: Schema.optionalKey(
    EventIdSchema.annotate({
      description:
        "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
    }),
  ),
}).annotate({ description: 'Ticket for museum entry, can be general admission or special event.' })

export type Ticket = Schema.Schema.Type<typeof TicketSchema>

export const BuyMuseumTicketsSchema = (() => {
  const M0 = Schema.Struct({ email: Schema.optionalKey(EmailSchema) })
  const M1 = TicketSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Data to purchase a ticket.' })

export type BuyMuseumTickets = Schema.Schema.Type<typeof BuyMuseumTicketsSchema>

export const TicketMessageSchema = Schema.String.annotate({
  description: 'Confirmation message after a ticket purchase.',
  jsonSchemaExamples: ['Museum general entry ticket purchased'],
})

export type TicketMessage = Schema.Schema.Type<typeof TicketMessageSchema>

export const TicketConfirmationSchema = Schema.String.annotate({
  description: 'Unique confirmation code used to verify ticket purchase.',
  jsonSchemaExamples: ['ticket-event-a98c8f-7eb12'],
})

export type TicketConfirmation = Schema.Schema.Type<typeof TicketConfirmationSchema>

export const MuseumTicketsConfirmationSchema = (() => {
  const M0 = TicketSchema
  const M1 = Schema.Struct({
    message: TicketMessageSchema,
    confirmationCode: TicketConfirmationSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Details for a museum ticket after a successful purchase.' })

export type MuseumTicketsConfirmation = Schema.Schema.Type<typeof MuseumTicketsConfirmationSchema>

export const TicketCodeImageSchema = Schema.instanceOf(File).annotate({
  description: 'Image of a ticket with a QR code used for museum or event entry.',
})

export type TicketCodeImage = Schema.Schema.Type<typeof TicketCodeImageSchema>

export const MuseumDailyHoursSchema = Schema.Struct({
  date: DateSchema.annotate({
    description: 'Date the operating hours apply to.',
    jsonSchemaExamples: ['2024-12-31'],
  }),
  timeOpen: Schema.String.check(Schema.isPattern(/^([01]\d|2[0-3]):?([0-5]\d)$/)).annotate({
    description: 'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
    jsonSchemaExamples: ['09:00'],
  }),
  timeClose: Schema.String.check(Schema.isPattern(/^([01]\d|2[0-3]):?([0-5]\d)$/)).annotate({
    description: 'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
    jsonSchemaExamples: ['18:00'],
  }),
}).annotate({ description: 'Daily operating hours for the museum.' })

export type MuseumDailyHours = Schema.Schema.Type<typeof MuseumDailyHoursSchema>

export const MuseumHoursSchema = Schema.Array(MuseumDailyHoursSchema).annotate({
  description: 'List of museum operating hours for a date range.',
})

export type MuseumHours = Schema.Schema.Type<typeof MuseumHoursSchema>

export const EventNameSchema = Schema.String.annotate({
  description: 'Name of the special event.',
  jsonSchemaExamples: ['Pirate Coding Workshop'],
})

export type EventName = Schema.Schema.Type<typeof EventNameSchema>

export const EventLocationSchema = Schema.String.annotate({
  description: 'Location where the special event is held.',
  jsonSchemaExamples: ['Computer Room'],
})

export type EventLocation = Schema.Schema.Type<typeof EventLocationSchema>

export const EventDescriptionSchema = Schema.String.annotate({
  description: 'Description of the special event.',
  jsonSchemaExamples: [
    'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
  ],
})

export type EventDescription = Schema.Schema.Type<typeof EventDescriptionSchema>

export const EventDatesSchema = Schema.Array(DateSchema).annotate({
  description: 'List of planned dates for the special event.',
})

export type EventDates = Schema.Schema.Type<typeof EventDatesSchema>

export const EventPriceSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ description: 'Price of a ticket for the special event.', jsonSchemaExamples: [25] })

export type EventPrice = Schema.Schema.Type<typeof EventPriceSchema>

export const SpecialEventFieldsSchema = Schema.Struct({
  name: Schema.optionalKey(EventNameSchema),
  location: Schema.optionalKey(EventLocationSchema),
  eventDescription: Schema.optionalKey(EventDescriptionSchema),
  dates: Schema.optionalKey(EventDatesSchema),
  price: Schema.optionalKey(EventPriceSchema),
})

export type SpecialEventFields = Schema.Schema.Type<typeof SpecialEventFieldsSchema>

export const SpecialEventSchema = Schema.Struct({
  eventId: Schema.optionalKey(EventIdSchema),
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export type SpecialEvent = Schema.Schema.Type<typeof SpecialEventSchema>

export const SpecialEventCollectionSchema = Schema.Array(SpecialEventSchema).annotate({
  description: 'List of upcoming special events.',
})

export type SpecialEventCollection = Schema.Schema.Type<typeof SpecialEventCollectionSchema>

export const ErrorSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['object'] })),
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Validation failed'] })),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PaginationPageParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
  .annotate({ jsonSchemaExamples: [2] })
export const PaginationLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
  .annotate({ jsonSchemaExamples: [15] })
export const EventIdParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
})
export const StartDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-02-23'] })
export const EndDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-04-18'] })
export const TicketIdParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
})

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-02-23'] }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [2] }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [15] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MuseumHoursSchema),
})

export const getSpecialEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-02-23'] }),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-04-18'] }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [2] }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [15] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpecialEventCollectionSchema),
})

export const postSpecialEventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpecialEventSchema),
  response: Schema.toStandardSchemaV1(SpecialEventSchema),
})

export const getSpecialEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpecialEventSchema),
})

export const deleteSpecialEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
      }),
    }),
  ),
})

export const patchSpecialEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SpecialEventFieldsSchema),
  response: Schema.toStandardSchemaV1(SpecialEventSchema),
})

export const postTicketsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BuyMuseumTicketsSchema),
  response: Schema.toStandardSchemaV1(MuseumTicketsConfirmationSchema),
})

export const getTicketsTicketIdQrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ticketId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
      }),
    }),
  ),
})
