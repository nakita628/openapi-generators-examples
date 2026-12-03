import { t } from 'elysia'

export const PreferParamsSchema = t.String({ default: 'return=minimal' })

export const PaypalRequestIdParamsSchema = t.String()

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 20, default: 10 })

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 100000, default: 1 })

export const TotalRequiredParamsSchema = t.Boolean({ default: false })

export const ProductIdParamsSchema = t.String()
