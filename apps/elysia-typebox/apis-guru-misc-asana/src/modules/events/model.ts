import { t, type UnwrapSchema } from 'elysia'
import { EventResponseSchema } from '../../components/schemas'

export const EventsModel = {
  getEventsQuery: t.Object({
    resource: t.String(),
    sync: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getEventsResponse200: t.Object(
    {
      data: t.Optional(t.Array(EventResponseSchema)),
      has_more: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates whether there are more events to pull.',
        }),
      ),
      sync: t.Optional(
        t.String({
          example: 'de4774f6915eae04714ca93bb2f5ee81',
          description: 'A sync token to be used with the next call to the /events endpoint.',
        }),
      ),
    },
    {
      description:
        'The full record for all events that have occurred since the sync token was created.',
    },
  ),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
