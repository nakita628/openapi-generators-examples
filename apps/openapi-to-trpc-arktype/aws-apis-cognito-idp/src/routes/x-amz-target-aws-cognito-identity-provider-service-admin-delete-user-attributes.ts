import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminDeleteUserAttributesRequestSchema,
  AdminDeleteUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributes: t.procedure
    .input(AdminDeleteUserAttributesRequestSchema)
    .output(AdminDeleteUserAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
