import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StoredValueVoidRequestSchema, StoredValueVoidResponseSchema } from '../components'

const t = initTRPC.create()

export const voidTransactionRouter = t.router({
  postVoidTransaction: t.procedure
    .input(Schema.toStandardSchemaV1(StoredValueVoidRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredValueVoidResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
