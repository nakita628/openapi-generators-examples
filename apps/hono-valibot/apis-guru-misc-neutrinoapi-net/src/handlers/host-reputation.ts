import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hostReputationHandler = new Hono().get(
  '/host-reputation',
  sValidator(
    'query',
    v.object({
      host: v.string(),
      'list-rating': v.pipe(
        v.optional(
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
          '3',
        ),
        v.metadata({ default: 3 }),
      ),
      zones: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
