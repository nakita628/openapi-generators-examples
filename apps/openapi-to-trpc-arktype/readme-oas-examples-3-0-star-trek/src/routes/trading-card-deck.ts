import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TradingCardDeckBaseResponseSchema, TradingCardDeckFullResponseSchema } from '../components'

const t = initTRPC.create()

export const tradingCardDeckRouter = t.router({
  getTradingCardDeck: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(TradingCardDeckFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTradingCardDeckSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(TradingCardDeckBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTradingCardDeckSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(TradingCardDeckBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
