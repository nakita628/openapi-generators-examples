import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopSentimentDetectionJobRequestSchema,
  StopSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopSentimentDetectionJob: t.procedure
    .input(StopSentimentDetectionJobRequestSchema)
    .output(StopSentimentDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
