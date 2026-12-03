import { t } from 'elysia'
import { NotificationSeveritySchema, OrderFieldSchema } from './schemas'

export const NotificationIdParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LimitParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const OrderFieldParamsSchema = OrderFieldSchema

export const TopicParamsSchema = t.String()

export const SearchParamsSchema = t.String()

export const ReadParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const SavedParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const CreatedAfterParamsSchema = t.String()

export const MinimumSeverityParamsSchema = NotificationSeveritySchema
