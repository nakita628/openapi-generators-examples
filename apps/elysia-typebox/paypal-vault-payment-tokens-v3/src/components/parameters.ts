import { t } from 'elysia'

export const PaypalRequestIdParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 1,
  maxLength: 10000,
})

export const CustomerIdParamsSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 7,
  maxLength: 36,
})

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 5, default: 5 })

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 10, default: 1 })

export const TotalRequiredParamsSchema = t.Boolean({ default: false })

export const IdParamsSchema = t.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 })
