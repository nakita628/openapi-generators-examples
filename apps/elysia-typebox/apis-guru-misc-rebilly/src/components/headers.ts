import { t } from 'elysia'

export const LocationHeaderSchema = t.String({ format: 'url' })

export const PaginationLimitHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const PaginationOffsetHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const PaginationTotalHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RateLimitLimitHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RateLimitRemainingHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RateLimitResetHeaderSchema = t.String()
