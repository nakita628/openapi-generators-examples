import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MarketEnumSchema, DirectionEnumSchema } from '../components'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  sValidator('param', v.object({ market: MarketEnumSchema })),
  sValidator(
    'query',
    v.object({
      direction: v.optional(DirectionEnumSchema),
      outputsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(50n),
        ),
        '30',
      ),
      country: v.optional(v.string(), 'USA'),
      price_greater_than: v.optional(v.string()),
      dp: v.optional(v.string(), '5'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
