import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDatabaseRequestSchema, CreateDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CreateDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101CreateDatabase: t.procedure
    .input(CreateDatabaseRequestSchema)
    .output(CreateDatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
