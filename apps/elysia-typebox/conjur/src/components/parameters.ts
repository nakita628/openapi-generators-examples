import { t } from 'elysia'

export const ServiceIDParamsSchema = t.String({ pattern: '^[^ :]+$' })

export const RequestIDParamsSchema = t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })
