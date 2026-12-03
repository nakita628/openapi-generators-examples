import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMaintenanceWindowRequestSchema,
  CreateMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMCreateMaintenanceWindow: t.procedure
    .input(CreateMaintenanceWindowRequestSchema)
    .output(CreateMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
