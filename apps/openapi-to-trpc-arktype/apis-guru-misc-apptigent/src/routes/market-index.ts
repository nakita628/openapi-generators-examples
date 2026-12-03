import { initTRPC, TRPCError } from '@trpc/server'
import { InputMarketIndexSchema, OutputMarketIndexSchema } from '../components'

const t = initTRPC.create()

export const MarketIndexRouter = t.router({
  postMarketIndex: t.procedure
    .input(InputMarketIndexSchema)
    .output(OutputMarketIndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
