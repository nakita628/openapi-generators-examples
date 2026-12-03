import { t } from 'elysia'
import { LogsFilterSchema } from './schemas'

export const ApiParamsSchema = t.String()

export const ApplicationIdParamsSchema = t.String()

export const CodeParamsSchema = t.String()

export const ConfiguredParamsSchema = t.Boolean()

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const EndDatetimeParamsSchema = t.String()

export const FilterParamsSchema = LogsFilterSchema

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const RawParamsSchema = t.Boolean({ default: false })

export const RedirectUriParamsSchema = t.String()

export const ResourceParamsSchema = t.String()

export const ScopeParamsSchema = t.Array(t.String())

export const ServiceIdParamsSchema = t.String()

export const StartDatetimeParamsSchema = t.String()

export const StateParamsSchema = t.String()

export const UnifiedApiParamsSchema = t.String()

export const XApideckAppIdParamsSchema = t.String()

export const XApideckConsumerIdParamsSchema = t.String()

export const XApideckDownstreamAuthorizationParamsSchema = t.String()

export const XApideckDownstreamMethodParamsSchema = t.String()

export const XApideckDownstreamUrlParamsSchema = t.String()

export const XApideckServiceIdParamsSchema = t.String()
