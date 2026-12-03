import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminUserGlobalSignOutRequestSchema,
  AdminUserGlobalSignOutResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOut: t.procedure
    .input(AdminUserGlobalSignOutRequestSchema)
    .output(AdminUserGlobalSignOutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
