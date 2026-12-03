import { t } from 'elysia'

export const CallbackParamsSchema = t.String()

export const CursorParamsSchema = t.String()

export const FieldParamsSchema = t.String({ minLength: 1, maxLength: 250, default: 'identifier' })

export const QueryParamsSchema = t.String()

export const SizeParamsSchema = t.Integer({ minimum: 10, maximum: 10000, default: 1000 })

export const SortParamsSchema = t.String({ minLength: 5, maxLength: 250 })

export const TotalOnlyParamsSchema = t.Boolean({ default: false })
