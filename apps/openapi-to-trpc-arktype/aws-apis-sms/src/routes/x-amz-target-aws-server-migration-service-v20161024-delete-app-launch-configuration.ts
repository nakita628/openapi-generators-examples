import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAppLaunchConfigurationRequestSchema,
  DeleteAppLaunchConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfiguration: t.procedure
      .input(DeleteAppLaunchConfigurationRequestSchema)
      .output(DeleteAppLaunchConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
