import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recentItemsHandler = new Hono().get(
  '/recent_items',
  sValidator(
    'query',
    v.partial(
      v.object({
        fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
        marker: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
