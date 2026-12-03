import { t } from 'elysia'

export const TransactionIdParamsSchema = t.String()

export const TrackingNumberParamsSchema = t.String()

export const AccountIdParamsSchema = t.String({
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
})

export const IdParamsSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 1,
  maxLength: 100,
})
