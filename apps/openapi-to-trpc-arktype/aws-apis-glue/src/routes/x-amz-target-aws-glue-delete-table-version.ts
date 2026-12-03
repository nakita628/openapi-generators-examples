import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTableVersionRequestSchema, DeleteTableVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteTableVersionRouter = t.router({
  postXAmzTargetAWSGlueDeleteTableVersion: t.procedure
    .input(DeleteTableVersionRequestSchema)
    .output(DeleteTableVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
