import { t } from 'elysia'
import { ModifierGroupFilterSchema } from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const FieldsParamsSchema = t.Union([t.String(), t.Null()])

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const LocationIdParamsSchema = t.String()

export const MerchantIdParamsSchema = t.String()

export const ModifierGroupFilterParamsSchema = ModifierGroupFilterSchema

export const RawParamsSchema = t.Boolean({ default: false })

export const ServiceIdParamsSchema = t.String()
