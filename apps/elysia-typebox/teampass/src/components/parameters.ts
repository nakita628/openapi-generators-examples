import { t } from 'elysia'

export const LimitParamsSchema = t.Integer({ minimum: 0, maximum: 500 })

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const IdempotencyKeyParamsSchema = t.String({
  pattern: '^[!-~]+$',
  minLength: 1,
  maxLength: 128,
})
