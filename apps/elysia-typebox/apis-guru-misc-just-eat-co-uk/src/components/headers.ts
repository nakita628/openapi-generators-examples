import { t } from 'elysia'

export const ExpiresAfterHeaderSchema = t.Date()

export const RetryAfterHeaderSchema = t.String()
