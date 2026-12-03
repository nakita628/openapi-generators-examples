import { t } from 'elysia'

export const RetryAfterHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RateLimitLimitHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RateLimitRemainingHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RateLimitResetHeaderSchema = t.String()
