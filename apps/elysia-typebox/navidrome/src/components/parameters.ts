import { t } from 'elysia'

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 2000, default: 100 })
