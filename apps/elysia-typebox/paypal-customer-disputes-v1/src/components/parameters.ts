import { t } from 'elysia'

export const StartTimeParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  default: 'Current date and time',
})

export const DisputedTransactionIdParamsSchema = t.String({
  pattern: '^[0-9A-Z_]+$',
  minLength: 1,
  maxLength: 255,
})

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 50, default: 10 })

export const NextPageTokenParamsSchema = t.String({
  pattern: '^[A-Za-z0-9+\\/=]+$',
  minLength: 1,
  maxLength: 255,
  default: 'The first page of data',
})

export const DisputeStateParamsSchema = t.String({
  pattern: '^[0-9A-Z_]+$',
  minLength: 1,
  maxLength: 2000,
})

export const UpdateTimeBeforeParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
})

export const UpdateTimeAfterParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
})

export const IdParamsSchema = t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 })
