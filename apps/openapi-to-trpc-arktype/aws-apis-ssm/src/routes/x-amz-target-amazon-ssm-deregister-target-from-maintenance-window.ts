import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterTargetFromMaintenanceWindowRequestSchema,
  DeregisterTargetFromMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindow: t.procedure
    .input(DeregisterTargetFromMaintenanceWindowRequestSchema)
    .output(DeregisterTargetFromMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
