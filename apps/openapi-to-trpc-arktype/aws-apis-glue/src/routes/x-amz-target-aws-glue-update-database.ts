import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDatabaseRequestSchema, UpdateDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateDatabaseRouter = t.router({
  postXAmzTargetAWSGlueUpdateDatabase: t.procedure
    .input(UpdateDatabaseRequestSchema)
    .output(UpdateDatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
