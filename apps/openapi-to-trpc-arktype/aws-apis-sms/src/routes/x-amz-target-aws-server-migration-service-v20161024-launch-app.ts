import { initTRPC, TRPCError } from '@trpc/server'
import { LaunchAppRequestSchema, LaunchAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024LaunchAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024LaunchApp: t.procedure
    .input(LaunchAppRequestSchema)
    .output(LaunchAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
