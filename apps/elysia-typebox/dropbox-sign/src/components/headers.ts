import { t } from 'elysia'

export const XRateLimitLimitHeaderSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 100,
})

export const XRateLimitRemainingHeaderSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 99,
})

export const XRatelimitResetHeaderSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 1430170900,
})

export const IdempotentReplayedHeaderSchema = t.Boolean()
