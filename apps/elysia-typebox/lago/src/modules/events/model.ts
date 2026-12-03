import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  findAllEventsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    external_subscription_id: t.Optional(
      t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
    ),
    code: t.Optional(t.String({ example: 'event-123' })),
    timestamp_from_started_at: t.Optional(t.Boolean({ example: true })),
    timestamp_from: t.Optional(t.Date({ example: '2022-08-08T00:00:00Z' })),
    timestamp_to: t.Optional(t.Date({ example: '2022-08-08T00:00:00Z' })),
  }),
  findEventParams: t.Object({ transaction_id: t.String({ example: 'transaction_1234567890' }) }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
