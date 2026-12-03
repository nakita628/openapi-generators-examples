import { t } from 'elysia'

export const CursorParamParamsSchema = t.String()

export const LimitParamParamsSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const SortOrderParamParamsSchema = t.UnionEnum(['asc', 'desc'], { default: 'desc' })
