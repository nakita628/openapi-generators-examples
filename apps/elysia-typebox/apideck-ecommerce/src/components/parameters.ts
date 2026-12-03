import { t } from 'elysia'
import { EcommerceCustomersFilterSchema, EcommerceOrdersFilterSchema } from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const CustomersFilterParamsSchema = EcommerceCustomersFilterSchema

export const FieldsParamsSchema = t.Union([t.String(), t.Null()])

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const OrdersFilterParamsSchema = EcommerceOrdersFilterSchema

export const RawParamsSchema = t.Boolean({ default: false })

export const ServiceIdParamsSchema = t.String()
