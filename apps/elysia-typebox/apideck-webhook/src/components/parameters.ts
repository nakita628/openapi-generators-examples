import { t } from 'elysia'
import { WebhookEventLogsFilterSchema } from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const DownstreamEventTypeParamsSchema = t.String()

export const FilterParamsSchema = WebhookEventLogsFilterSchema

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const LookupIdParamsSchema = t.String()

export const LookupIdTokenParamsSchema = t.String()

export const ServiceIdParamsSchema = t.String()

export const WebhookTokenParamsSchema = t.String()
