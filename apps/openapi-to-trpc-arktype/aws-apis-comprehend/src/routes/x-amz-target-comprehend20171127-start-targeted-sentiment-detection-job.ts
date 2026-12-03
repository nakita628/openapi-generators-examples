import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartTargetedSentimentDetectionJobRequestSchema,
  StartTargetedSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartTargetedSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartTargetedSentimentDetectionJob: t.procedure
    .input(StartTargetedSentimentDetectionJobRequestSchema)
    .output(StartTargetedSentimentDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
