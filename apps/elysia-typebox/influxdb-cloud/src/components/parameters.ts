import { t } from 'elysia'

export const TraceSpanParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 20 })

export const DescendingParamsSchema = t.Boolean({ default: false })

export const SortByParamsSchema = t.String()

export const AfterParamsSchema = t.String()
