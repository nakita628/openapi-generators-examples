import { t, type UnwrapSchema } from 'elysia'

export const CheckSubscriptionModel = {
  getSubscriptionDataParams: t.Object({ id: t.String() }),
} as const

export type CheckSubscriptionModel = {
  [k in keyof typeof CheckSubscriptionModel]: UnwrapSchema<(typeof CheckSubscriptionModel)[k]>
}
