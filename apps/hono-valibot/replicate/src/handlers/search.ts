import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono().get(
  '/search',
  sValidator(
    'query',
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['nano banana'] })),
      limit: v.pipe(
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
        v.metadata({ examples: [10], default: 20 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
