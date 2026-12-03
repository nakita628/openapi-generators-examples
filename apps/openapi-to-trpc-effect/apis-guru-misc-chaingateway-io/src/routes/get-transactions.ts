import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTransactionsRequestSchema, GetTransactionsSchema } from '../components'

const t = initTRPC.create()

export const getTransactionsRouter = t.router({
  postGetTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(GetTransactionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTransactionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
