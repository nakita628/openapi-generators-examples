import { initTRPC, TRPCError } from '@trpc/server'
import { GetTokenBalanceRequestSchema, GetTokenBalanceSchema } from '../components'

const t = initTRPC.create()

export const getTokenBalanceRouter = t.router({
  postGetTokenBalance: t.procedure
    .input(GetTokenBalanceRequestSchema)
    .output(GetTokenBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
