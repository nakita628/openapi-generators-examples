import { t, type UnwrapSchema } from 'elysia'
import { EventSchema } from '../../components/schemas'

export const BusModel = {
  PostEventBody: t.Object({
    event: EventSchema,
    notifiedSubscribers: t.Optional(
      t.Array(t.String(), {
        description: 'The IDs of subscriptions that have already received this event',
      }),
    ),
  }),
  PutSubscriptionParams: t.Object({ subscriptionId: t.String() }),
  PutSubscriptionBody: t.Object({
    topics: t.Array(t.String(), { description: 'The topics to subscribe to' }),
  }),
  GetSubscriptionEventsParams: t.Object({ subscriptionId: t.String() }),
  GetSubscriptionEventsResponse200: t.Object({ events: t.Array(EventSchema) }),
} as const

export type BusModel = { [k in keyof typeof BusModel]: UnwrapSchema<(typeof BusModel)[k]> }
