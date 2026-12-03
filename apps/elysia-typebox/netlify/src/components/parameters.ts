import { t } from 'elysia'

export const PageParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const PerPageParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const RetryCountParamsSchema = t.Integer({ maximum: 9007199254740991 })
