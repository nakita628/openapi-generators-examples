import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGroupRequestSchema, CreateGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreCreateGroupRouter = t.router({
  postXAmzTargetAWSIdentityStoreCreateGroup: t.procedure
    .input(CreateGroupRequestSchema)
    .output(CreateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
