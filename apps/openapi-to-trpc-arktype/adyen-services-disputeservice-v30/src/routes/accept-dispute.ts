import { initTRPC, TRPCError } from '@trpc/server'
import { AcceptDisputeRequestSchema, AcceptDisputeResponseSchema } from '../components'

const t = initTRPC.create()

export const acceptDisputeRouter = t.router({
  postAcceptDispute: t.procedure
    .input(AcceptDisputeRequestSchema)
    .output(AcceptDisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
