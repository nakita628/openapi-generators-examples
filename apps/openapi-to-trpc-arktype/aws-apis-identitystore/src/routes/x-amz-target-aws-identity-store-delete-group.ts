import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGroupRequestSchema, DeleteGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDeleteGroupRouter = t.router({
  postXAmzTargetAWSIdentityStoreDeleteGroup: t.procedure
    .input(DeleteGroupRequestSchema)
    .output(DeleteGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
