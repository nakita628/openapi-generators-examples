import { initTRPC, TRPCError } from '@trpc/server'
import { AdminEnableUserRequestSchema, AdminEnableUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUser: t.procedure
    .input(AdminEnableUserRequestSchema)
    .output(AdminEnableUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
