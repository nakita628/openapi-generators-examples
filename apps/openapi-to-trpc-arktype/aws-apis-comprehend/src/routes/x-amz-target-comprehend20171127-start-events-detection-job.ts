import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartEventsDetectionJobRequestSchema,
  StartEventsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartEventsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartEventsDetectionJob: t.procedure
    .input(StartEventsDetectionJobRequestSchema)
    .output(StartEventsDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
