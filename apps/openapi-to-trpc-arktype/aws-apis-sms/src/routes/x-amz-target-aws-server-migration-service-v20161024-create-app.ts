import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAppRequestSchema, CreateAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024CreateAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024CreateApp: t.procedure
    .input(CreateAppRequestSchema)
    .output(CreateAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
