import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMaintenanceWindowRequestSchema,
  UpdateMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMUpdateMaintenanceWindow: t.procedure
    .input(UpdateMaintenanceWindowRequestSchema)
    .output(UpdateMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
