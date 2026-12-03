import { initTRPC, TRPCError } from '@trpc/server'
import { GetTableRequestSchema, GetTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTableRouter = t.router({
  postXAmzTargetAWSGlueGetTable: t.procedure
    .input(GetTableRequestSchema)
    .output(GetTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
