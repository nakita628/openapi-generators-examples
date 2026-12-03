import { t } from 'elysia'

export const RequestIdHeaderSchema = t.String({ example: '19NKYQ7EBT9ZX' })

export const RetryAfterHeaderSchema = t.Integer({ maximum: 9007199254740991, example: 120 })
