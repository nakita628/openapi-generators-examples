import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DebitAccountHolderRequestSchema, DebitAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const debitAccountHolderRouter = t.router({
  postDebitAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(DebitAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(DebitAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
