import { t } from 'elysia'

export const ShouldRetryHeaderSchema = t.Boolean()

export const XNextTokenHeaderSchema = t.String()

export const XTotalRunningHeaderSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})
