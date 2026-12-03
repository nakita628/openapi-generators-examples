import { t } from 'elysia'

export const SubscriptionIdParamsSchema = t.String({ format: 'uuid' })

export const SubscriptionItemIdParamsSchema = t.String({ format: 'uuid' })

export const UsageRecordIdParamsSchema = t.String({ format: 'uuid' })

export const IdempotencyKeyParamsSchema = t.String()
