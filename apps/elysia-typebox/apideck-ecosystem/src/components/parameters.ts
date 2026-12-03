import { t } from 'elysia'

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const EcosystemIdParamsSchema = t.String()

export const ExternalIdParamsSchema = t.String()

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 50 })
