import { t } from 'elysia'

export const TicketTypeSchema = t.UnionEnum(['event', 'general'], {
  example: 'event',
  description:
    'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
  default: undefined,
})

export const DateSchema = t.Date({ example: '2023-10-29' })

export const EmailSchema = t.String({
  format: 'email',
  example: 'museum-lover@example.com',
  description: 'Email address for ticket purchaser.',
})

export const TicketIdSchema = t.String({
  format: 'uuid',
  example: 'a54a57ca-36f8-421b-a6b4-2e8f26858a4c',
  description: 'Unique identifier for museum ticket. Generated when purchased.',
})

export const EventIdSchema = t.String({
  format: 'uuid',
  example: '3be6453c-03eb-4357-ae5a-984a0e574a54',
  description: 'Identifier for a special event.',
})

export const TicketSchema = t.Object(
  {
    ticketId: t.Optional(TicketIdSchema),
    ticketDate: DateSchema,
    ticketType: TicketTypeSchema,
    eventId: t.Optional(EventIdSchema),
  },
  { description: 'Ticket for museum entry, can be general admission or special event.' },
)

export const BuyMuseumTicketsSchema = t.Intersect(
  [t.Object({ email: t.Optional(EmailSchema) }), TicketSchema],
  { description: 'Data to purchase a ticket.' },
)

export const TicketMessageSchema = t.String({
  example: 'Museum general entry ticket purchased',
  description: 'Confirmation message after a ticket purchase.',
})

export const TicketConfirmationSchema = t.String({
  example: 'ticket-event-a98c8f-7eb12',
  description: 'Unique confirmation code used to verify ticket purchase.',
})

export const MuseumTicketsConfirmationSchema = t.Intersect(
  [
    TicketSchema,
    t.Object({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }),
  ],
  { description: 'Details for a museum ticket after a successful purchase.' },
)

export const TicketCodeImageSchema = t.File({
  description: 'Image of a ticket with a QR code used for museum or event entry.',
})

export const MuseumDailyHoursSchema = t.Object(
  {
    date: DateSchema,
    timeOpen: t.String({
      pattern: '^([01]\\d|2[0-3]):?([0-5]\\d)$',
      example: '09:00',
      description: 'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
    }),
    timeClose: t.String({
      pattern: '^([01]\\d|2[0-3]):?([0-5]\\d)$',
      example: '18:00',
      description: 'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
    }),
  },
  { description: 'Daily operating hours for the museum.' },
)

export const MuseumHoursSchema = t.Array(MuseumDailyHoursSchema, {
  description: 'List of museum operating hours for a date range.',
})

export const EventNameSchema = t.String({
  example: 'Pirate Coding Workshop',
  description: 'Name of the special event.',
})

export const EventLocationSchema = t.String({
  example: 'Computer Room',
  description: 'Location where the special event is held.',
})

export const EventDescriptionSchema = t.String({
  example: 'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
  description: 'Description of the special event.',
})

export const EventDatesSchema = t.Array(DateSchema, {
  description: 'List of planned dates for the special event.',
})

export const EventPriceSchema = t.Number({
  format: 'float',
  example: 25,
  description: 'Price of a ticket for the special event.',
})

export const SpecialEventFieldsSchema = t.Object({
  name: t.Optional(EventNameSchema),
  location: t.Optional(EventLocationSchema),
  eventDescription: t.Optional(EventDescriptionSchema),
  dates: t.Optional(EventDatesSchema),
  price: t.Optional(EventPriceSchema),
})

export const SpecialEventSchema = t.Object({
  eventId: t.Optional(EventIdSchema),
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export const SpecialEventCollectionSchema = t.Array(SpecialEventSchema, {
  description: 'List of upcoming special events.',
})

export const ErrorSchema = t.Object({
  type: t.Optional(t.String({ example: 'object' })),
  title: t.Optional(t.String({ example: 'Validation failed' })),
})
