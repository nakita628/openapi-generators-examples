import { t } from 'elysia'

export const AcceptParamsSchema = t.String({ example: 'application/json' })

export const ContentTypeParamsSchema = t.String({ example: 'application/json' })

export const FHasInputInvoiceParamsSchema = t.Boolean({ default: false })

export const OrderIdParamsSchema = t.String({ example: '70caf3941s6df1' })

export const PaymentIdParamsSchema = t.String({ example: '45hsfg5jkyu1384jdsfgh654sfgj1' })

export const ReasonParamsSchema = t.String({ example: 'data-validation' })
