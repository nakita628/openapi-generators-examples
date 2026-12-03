import { initTRPC, TRPCError } from '@trpc/server'
import {
  AccountHolderTransactionListRequestSchema,
  AccountHolderTransactionListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountHolderTransactionListRouter = t.router({
  postAccountHolderTransactionList: t.procedure
    .input(AccountHolderTransactionListRequestSchema)
    .output(AccountHolderTransactionListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
