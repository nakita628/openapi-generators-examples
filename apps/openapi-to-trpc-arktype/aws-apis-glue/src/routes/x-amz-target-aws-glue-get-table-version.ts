import { initTRPC, TRPCError } from '@trpc/server'
import { GetTableVersionRequestSchema, GetTableVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTableVersionRouter = t.router({
  postXAmzTargetAWSGlueGetTableVersion: t.procedure
    .input(GetTableVersionRequestSchema)
    .output(GetTableVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
