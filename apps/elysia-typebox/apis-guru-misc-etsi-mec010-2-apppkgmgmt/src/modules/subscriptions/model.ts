import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionsModel = {
  individualSubscriptionGETParams: t.Object({ subscriptionId: t.String() }),
  individualSubscriptionDELETEParams: t.Object({ subscriptionId: t.String() }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
