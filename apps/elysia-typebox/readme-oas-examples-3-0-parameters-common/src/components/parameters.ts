import { t } from 'elysia'

export const LimitParamParamsSchema = t.Integer({ minimum: 1, maximum: 50, default: 20 })
