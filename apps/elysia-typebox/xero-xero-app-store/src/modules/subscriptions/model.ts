import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionsModel = {
  getSubscriptionParams: t.Object({ subscriptionId: t.String({ format: 'uuid' }) }),
  postUsageRecordsParams: t.Object({
    subscriptionId: t.String({ format: 'uuid' }),
    subscriptionItemId: t.String({ format: 'uuid' }),
  }),
  postUsageRecordsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  putUsageRecordsParams: t.Object({
    subscriptionId: t.String({ format: 'uuid' }),
    subscriptionItemId: t.String({ format: 'uuid' }),
    usageRecordId: t.String({ format: 'uuid' }),
  }),
  putUsageRecordsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  getUsageRecordsParams: t.Object({ subscriptionId: t.String({ format: 'uuid' }) }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
