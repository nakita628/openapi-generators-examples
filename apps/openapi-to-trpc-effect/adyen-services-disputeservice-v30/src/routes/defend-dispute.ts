import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefendDisputeRequestSchema, DefendDisputeResponseSchema } from '../components'

const t = initTRPC.create()

export const defendDisputeRouter = t.router({
  postDefendDispute: t.procedure
    .input(Schema.toStandardSchemaV1(DefendDisputeRequestSchema))
    .output(Schema.toStandardSchemaV1(DefendDisputeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
