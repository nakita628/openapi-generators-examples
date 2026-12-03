import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartEntitiesDetectionJobRequestSchema,
  StartEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartEntitiesDetectionJob: t.procedure
    .input(StartEntitiesDetectionJobRequestSchema)
    .output(StartEntitiesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
