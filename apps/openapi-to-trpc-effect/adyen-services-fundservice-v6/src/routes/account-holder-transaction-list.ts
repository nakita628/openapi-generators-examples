import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountHolderTransactionListRequestSchema,
  AccountHolderTransactionListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountHolderTransactionListRouter = t.router({
  postAccountHolderTransactionList: t.procedure
    .input(Schema.toStandardSchemaV1(AccountHolderTransactionListRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountHolderTransactionListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
