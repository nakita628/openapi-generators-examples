import { initTRPC, TRPCError } from '@trpc/server'
import { GetEthereumBalanceRequestSchema, GetEthereumBalanceSchema } from '../components'

const t = initTRPC.create()

export const getEthereumBalanceRouter = t.router({
  postGetEthereumBalance: t.procedure
    .input(GetEthereumBalanceRequestSchema)
    .output(GetEthereumBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
