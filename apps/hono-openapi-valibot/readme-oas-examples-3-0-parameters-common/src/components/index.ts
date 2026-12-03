import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const LimitParamParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      '20',
    ),
    v.metadata({ default: 20 }),
  ),
)
