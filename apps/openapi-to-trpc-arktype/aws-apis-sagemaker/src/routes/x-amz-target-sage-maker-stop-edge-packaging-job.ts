import { initTRPC, TRPCError } from '@trpc/server'
import { StopEdgePackagingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopEdgePackagingJobRouter = t.router({
  postXAmzTargetSageMakerStopEdgePackagingJob: t.procedure
    .input(StopEdgePackagingJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
