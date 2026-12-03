import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAppRequestSchema, UpdateAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024UpdateAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024UpdateApp: t.procedure
    .input(UpdateAppRequestSchema)
    .output(UpdateAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
