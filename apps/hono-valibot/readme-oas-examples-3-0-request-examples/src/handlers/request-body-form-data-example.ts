import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const requestBodyFormDataExampleHandler = new Hono().post(
  '/requestBody-form-data-example',
  sValidator(
    'form',
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
