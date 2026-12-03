import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionsModel = {
  list_subscriptionsQuery: t.Object({
    subscription_key: t.Optional(t.String()),
    subscription_type: t.Optional(t.String()),
  }),
  list_subscriptionsHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  add_subscriptionHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_subscriptionParams: t.Object({ subscriptionId: t.String() }),
  get_subscriptionHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  update_subscriptionParams: t.Object({ subscriptionId: t.String() }),
  update_subscriptionHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_subscriptionParams: t.Object({ subscriptionId: t.String() }),
  delete_subscriptionHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
