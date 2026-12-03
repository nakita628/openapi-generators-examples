import { t } from 'elysia'

export const CorrelationIDHeaderSchema = t.String({ format: 'uuid' })

export const RequestIDHeaderSchema = t.String()
