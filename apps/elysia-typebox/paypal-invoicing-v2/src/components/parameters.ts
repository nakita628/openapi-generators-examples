import { t } from 'elysia'

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 1000, default: 1 })

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 20 })

export const TotalRequiredParamsSchema = t.Boolean({ default: false })

export const FieldsParamsSchema = t.String({
  pattern: '(?i)^(all|none)$',
  minLength: 0,
  maxLength: 2147483647,
  default: 'all',
})

export const InvoiceIdParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 0,
  maxLength: 2147483647,
})

export const TransactionIdParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 0,
  maxLength: 2147483647,
})

export const SendToRecipientParamsSchema = t.Boolean({ default: true })

export const SendToInvoicerParamsSchema = t.Boolean({ default: true })

export const TemplateIdParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 0,
  maxLength: 2147483647,
})

export const IdParamsSchema = t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 24 })
