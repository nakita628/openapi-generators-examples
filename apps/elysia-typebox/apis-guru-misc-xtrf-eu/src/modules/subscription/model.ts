import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionModel = {
  unsubscribeParams: t.Object({ subscriptionId: t.String() }),
} as const

export type SubscriptionModel = {
  [k in keyof typeof SubscriptionModel]: UnwrapSchema<(typeof SubscriptionModel)[k]>
}
