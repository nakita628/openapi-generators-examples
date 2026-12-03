import { initTRPC, TRPCError } from '@trpc/server'
import { StopPHIDetectionJobRequestSchema, StopPHIDetectionJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopPHIDetectionJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopPHIDetectionJob: t.procedure
    .input(StopPHIDetectionJobRequestSchema)
    .output(StopPHIDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
