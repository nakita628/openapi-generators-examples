import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterTaskWithMaintenanceWindowRequestSchema,
  RegisterTaskWithMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindow: t.procedure
    .input(RegisterTaskWithMaintenanceWindowRequestSchema)
    .output(RegisterTaskWithMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
