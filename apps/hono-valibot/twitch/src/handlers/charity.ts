import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const charityHandler = new Hono()
  .get(
    '/charity/campaigns',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity/donations',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        first: v.optional(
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
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
