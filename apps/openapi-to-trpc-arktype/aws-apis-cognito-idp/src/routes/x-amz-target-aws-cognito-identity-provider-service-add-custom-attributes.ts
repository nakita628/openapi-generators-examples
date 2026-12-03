import { initTRPC, TRPCError } from '@trpc/server'
import { AddCustomAttributesRequestSchema, AddCustomAttributesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributes: t.procedure
    .input(AddCustomAttributesRequestSchema)
    .output(AddCustomAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
