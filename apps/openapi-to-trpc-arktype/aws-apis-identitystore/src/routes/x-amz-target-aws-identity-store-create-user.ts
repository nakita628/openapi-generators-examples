import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreCreateUserRouter = t.router({
  postXAmzTargetAWSIdentityStoreCreateUser: t.procedure
    .input(CreateUserRequestSchema)
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
