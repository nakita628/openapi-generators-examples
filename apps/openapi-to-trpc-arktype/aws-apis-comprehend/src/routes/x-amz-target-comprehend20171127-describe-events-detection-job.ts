import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEventsDetectionJobRequestSchema,
  DescribeEventsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEventsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEventsDetectionJob: t.procedure
    .input(DescribeEventsDetectionJobRequestSchema)
    .output(DescribeEventsDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
