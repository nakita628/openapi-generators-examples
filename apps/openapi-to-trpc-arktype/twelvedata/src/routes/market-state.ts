import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MarketStateResponseItemSchema } from '../components'

const t = initTRPC.create()

export const marketStateRouter = t.router({
  getMarketState: t.procedure
    .input(type({ 'exchange?': 'string', 'code?': 'string', 'country?': 'string' }))
    .output(type(MarketStateResponseItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
