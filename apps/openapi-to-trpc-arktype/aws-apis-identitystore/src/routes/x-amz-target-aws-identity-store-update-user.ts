import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUserRequestSchema, UpdateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreUpdateUserRouter = t.router({
  postXAmzTargetAWSIdentityStoreUpdateUser: t.procedure
    .input(UpdateUserRequestSchema)
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
