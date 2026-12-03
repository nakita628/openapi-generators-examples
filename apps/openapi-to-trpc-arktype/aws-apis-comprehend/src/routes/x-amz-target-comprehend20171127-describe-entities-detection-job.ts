import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEntitiesDetectionJobRequestSchema,
  DescribeEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEntitiesDetectionJob: t.procedure
    .input(DescribeEntitiesDetectionJobRequestSchema)
    .output(DescribeEntitiesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
