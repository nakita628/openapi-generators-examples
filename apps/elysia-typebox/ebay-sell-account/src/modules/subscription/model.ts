import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionModel = {
  getSubscriptionQuery: t.Object({
    limit: t.Optional(t.String()),
    continuation_token: t.Optional(t.String()),
  }),
} as const

export type SubscriptionModel = {
  [k in keyof typeof SubscriptionModel]: UnwrapSchema<(typeof SubscriptionModel)[k]>
}
