import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBankAccountRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteBankAccountsRouter = t.router({
  postDeleteBankAccounts: t.procedure
    .input(DeleteBankAccountRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
