import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSchemaInputSchema, DeleteSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSchemaRouter = t.router({
  postXAmzTargetAWSGlueDeleteSchema: t.procedure
    .input(DeleteSchemaInputSchema)
    .output(DeleteSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
