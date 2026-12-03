import { t, type UnwrapSchema } from 'elysia'

export const EventsubscriptionsModel = {
  GetEventSubscriptionsParams: t.Object({ SubscriptionId: t.String() }),
} as const

export type EventsubscriptionsModel = {
  [k in keyof typeof EventsubscriptionsModel]: UnwrapSchema<(typeof EventsubscriptionsModel)[k]>
}
