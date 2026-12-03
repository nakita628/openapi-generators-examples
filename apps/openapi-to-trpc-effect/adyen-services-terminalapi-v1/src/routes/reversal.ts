import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReversalRequestSchema, ReversalResponseSchema } from '../components'

const t = initTRPC.create()

export const reversalRouter = t.router({
  postReversal: t.procedure
    .input(Schema.toStandardSchemaV1(ReversalRequestSchema))
    .output(Schema.toStandardSchemaV1(ReversalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
