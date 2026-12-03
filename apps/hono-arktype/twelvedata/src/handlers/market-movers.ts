import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MarketEnumSchema, DirectionEnumSchema } from '../components'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  sValidator('param', type({ market: MarketEnumSchema })),
  sValidator(
    'query',
    type({
      'direction?': DirectionEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'country?': 'string',
      'price_greater_than?': 'string',
      'dp?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
