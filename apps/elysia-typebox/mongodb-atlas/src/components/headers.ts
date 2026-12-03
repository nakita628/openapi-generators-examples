import { t } from 'elysia'

export const HeaderRateLimitLimitHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const HeaderRateLimitRemainingHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const HeaderRetryAfterHeaderSchema = t.Integer({ maximum: 9007199254740991 })
