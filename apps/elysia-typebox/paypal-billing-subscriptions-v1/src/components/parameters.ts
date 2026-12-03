import { t } from 'elysia'

export const PreferParamsSchema = t.String({ default: 'return=minimal' })

export const PaypalRequestIdParamsSchema = t.String()

export const ProductIdParamsSchema = t.String({ minLength: 6, maxLength: 50 })

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 20, default: 10 })

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 100000, default: 1 })

export const TotalRequiredParamsSchema = t.Boolean({ default: false })

export const IdParamsSchema = t.String()

export const FieldsParamsSchema = t.String({ minLength: 1, maxLength: 100 })

export const StartTimeParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
})

export const EndTimeParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
})
