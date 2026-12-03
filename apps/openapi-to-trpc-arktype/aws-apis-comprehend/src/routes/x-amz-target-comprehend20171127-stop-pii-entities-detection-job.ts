import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopPiiEntitiesDetectionJobRequestSchema,
  StopPiiEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopPiiEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopPiiEntitiesDetectionJob: t.procedure
    .input(StopPiiEntitiesDetectionJobRequestSchema)
    .output(StopPiiEntitiesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
