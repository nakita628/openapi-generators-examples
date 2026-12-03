import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CloseAccountRequestSchema, CloseAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const closeAccountRouter = t.router({
  postCloseAccount: t.procedure
    .input(Schema.toStandardSchemaV1(CloseAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(CloseAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
