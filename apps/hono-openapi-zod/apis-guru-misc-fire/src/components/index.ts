import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const LimitParamParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(200),
    )
    .default(10),
)
export const OffsetParamParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0),
)
export const OrderByParamParamsSchema = resolver(z.literal('DATE'))
export const OrderParamParamsSchema = resolver(z.enum(['ASC', 'DESC']))

export const BearerAuthSecurityScheme = {
  bearerFormat: 'API Access Token',
  scheme: 'bearer',
  type: 'http',
}

export const UnauthorisedErrorResponse = { description: 'Access Token is Invalid or missing' }
