import { t } from 'elysia'

export const ApiVersionParameterParamsSchema = t.String()

export const TenantIDInPathParamsSchema = t.String()

export const TopParamsSchema = t.Integer({ minimum: 1, maximum: 999, default: 100 })
