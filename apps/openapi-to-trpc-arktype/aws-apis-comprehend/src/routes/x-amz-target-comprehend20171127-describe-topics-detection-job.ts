import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTopicsDetectionJobRequestSchema,
  DescribeTopicsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeTopicsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeTopicsDetectionJob: t.procedure
    .input(DescribeTopicsDetectionJobRequestSchema)
    .output(DescribeTopicsDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
