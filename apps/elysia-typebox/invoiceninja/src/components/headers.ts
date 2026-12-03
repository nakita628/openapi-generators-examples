import { t } from 'elysia'

export const XMINIMUMCLIENTVERSIONHeaderSchema = t.String()

export const XRateLimitRemainingHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const XRateLimitLimitHeaderSchema = t.Integer({ maximum: 9007199254740991 })
