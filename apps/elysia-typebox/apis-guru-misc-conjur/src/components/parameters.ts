import { t } from 'elysia'

export const RequestIDParamsSchema = t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })

export const ServiceIDParamsSchema = t.String()
