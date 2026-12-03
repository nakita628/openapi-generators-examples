import { initTRPC, TRPCError } from '@trpc/server'
import {
  AccountHolderBalanceRequestSchema,
  AccountHolderBalanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountHolderBalanceRouter = t.router({
  postAccountHolderBalance: t.procedure
    .input(AccountHolderBalanceRequestSchema)
    .output(AccountHolderBalanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
