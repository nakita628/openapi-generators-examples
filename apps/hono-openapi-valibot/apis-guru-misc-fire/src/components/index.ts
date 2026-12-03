import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const LimitParamParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const OffsetParamParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const OrderByParamParamsSchema = resolver(v.literal('DATE'))
export const OrderParamParamsSchema = resolver(v.picklist(['ASC', 'DESC']))

export const BearerAuthSecurityScheme = {
  bearerFormat: 'API Access Token',
  scheme: 'bearer',
  type: 'http',
}

export const UnauthorisedErrorResponse = { description: 'Access Token is Invalid or missing' }
