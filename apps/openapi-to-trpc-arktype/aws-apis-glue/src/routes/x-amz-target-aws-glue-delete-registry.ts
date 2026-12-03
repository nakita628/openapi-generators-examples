import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRegistryInputSchema, DeleteRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteRegistryRouter = t.router({
  postXAmzTargetAWSGlueDeleteRegistry: t.procedure
    .input(DeleteRegistryInputSchema)
    .output(DeleteRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
