import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopEntitiesDetectionJobRequestSchema,
  StopEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopEntitiesDetectionJob: t.procedure
    .input(StopEntitiesDetectionJobRequestSchema)
    .output(StopEntitiesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
