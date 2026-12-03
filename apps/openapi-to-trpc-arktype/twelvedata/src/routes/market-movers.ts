import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DirectionEnumSchema,
  MarketEnumSchema,
  MarketMoversResponseBodySchema,
} from '../components'

const t = initTRPC.create()

export const marketMoversRouter = t.router({
  getMarketMoversMarket: t.procedure
    .input(
      type({
        market: MarketEnumSchema,
        'direction?': DirectionEnumSchema,
        'outputsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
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
    )
    .output(MarketMoversResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
