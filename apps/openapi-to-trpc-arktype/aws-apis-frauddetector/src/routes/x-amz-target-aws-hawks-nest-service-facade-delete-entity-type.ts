import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEntityTypeRequestSchema, DeleteEntityTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityType: t.procedure
    .input(DeleteEntityTypeRequestSchema)
    .output(DeleteEntityTypeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
