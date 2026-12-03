import { t } from 'elysia'

export const IdempotencyKeyParamsSchema = t.String({ minLength: 1, maxLength: 255 })
