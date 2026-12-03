import { initTRPC, TRPCError } from '@trpc/server'
import { StopLabelingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopLabelingJobRouter = t.router({
  postXAmzTargetSageMakerStopLabelingJob: t.procedure
    .input(StopLabelingJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
