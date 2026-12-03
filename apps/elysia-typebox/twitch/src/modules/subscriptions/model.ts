import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionsModel = {
  getBroadcasterSubscriptionsQuery: t.Object({
    broadcaster_id: t.String(),
    user_id: t.Optional(t.Array(t.String())),
    first: t.Optional(t.String()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  checkUserSubscriptionQuery: t.Object({ broadcaster_id: t.String(), user_id: t.String() }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
