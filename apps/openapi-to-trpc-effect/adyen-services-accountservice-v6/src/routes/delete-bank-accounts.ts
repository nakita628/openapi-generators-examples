import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBankAccountRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteBankAccountsRouter = t.router({
  postDeleteBankAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBankAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
