import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransactionStatusRequestSchema, TransactionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const transactionstatusRouter = t.router({
  postTransactionstatus: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
