import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CloseAccountHolderRequestSchema, CloseAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const closeAccountHolderRouter = t.router({
  postCloseAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(CloseAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(CloseAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
