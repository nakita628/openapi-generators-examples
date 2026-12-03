import { initTRPC, TRPCError } from '@trpc/server'
import { PutEvaluationsRequestSchema, PutEvaluationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutEvaluationsRouter = t.router({
  postXAmzTargetStarlingDoveServicePutEvaluations: t.procedure
    .input(PutEvaluationsRequestSchema)
    .output(PutEvaluationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
