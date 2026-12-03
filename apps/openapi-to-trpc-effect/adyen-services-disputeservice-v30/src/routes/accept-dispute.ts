import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcceptDisputeRequestSchema, AcceptDisputeResponseSchema } from '../components'

const t = initTRPC.create()

export const acceptDisputeRouter = t.router({
  postAcceptDispute: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptDisputeRequestSchema))
    .output(Schema.toStandardSchemaV1(AcceptDisputeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
