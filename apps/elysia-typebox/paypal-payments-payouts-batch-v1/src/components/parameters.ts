import { t } from 'elysia'

export const PaypalRequestIdParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 1,
  maxLength: 1000,
})

export const IdParamsSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })

export const FieldsParamsSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })

export const PageParamsSchema = t.Integer({ minimum: 0, maximum: 1000, default: 1 })

export const PageSizeParamsSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const TotalRequiredParamsSchema = t.Boolean({ default: false })

export const PayoutItemIdParamsSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 32 })
