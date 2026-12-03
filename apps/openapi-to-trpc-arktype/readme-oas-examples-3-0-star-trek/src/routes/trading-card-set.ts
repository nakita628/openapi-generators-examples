import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TradingCardSetBaseResponseSchema, TradingCardSetFullResponseSchema } from '../components'

const t = initTRPC.create()

export const tradingCardSetRouter = t.router({
  getTradingCardSet: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(TradingCardSetFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTradingCardSetSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(TradingCardSetBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTradingCardSetSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(TradingCardSetBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
