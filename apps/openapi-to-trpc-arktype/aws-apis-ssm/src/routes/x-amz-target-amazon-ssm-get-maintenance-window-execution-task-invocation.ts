import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
  GetMaintenanceWindowExecutionTaskInvocationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocation: t.procedure
    .input(GetMaintenanceWindowExecutionTaskInvocationRequestSchema)
    .output(GetMaintenanceWindowExecutionTaskInvocationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
