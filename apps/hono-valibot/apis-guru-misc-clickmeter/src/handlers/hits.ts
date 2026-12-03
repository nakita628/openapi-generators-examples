import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hitsHandler = new Hono().get(
  '/hits',
  sValidator(
    'query',
    v.object({
      timeframe: v.picklist([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: v.optional(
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
      offset: v.optional(v.string()),
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
