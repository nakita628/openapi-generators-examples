import { initTRPC, TRPCError } from '@trpc/server'
import { GetSchemaVersionInputSchema, GetSchemaVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaVersionRouter = t.router({
  postXAmzTargetAWSGlueGetSchemaVersion: t.procedure
    .input(GetSchemaVersionInputSchema)
    .output(GetSchemaVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
