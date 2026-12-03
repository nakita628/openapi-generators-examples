import { initTRPC, TRPCError } from '@trpc/server'
import { GetUICustomizationRequestSchema, GetUICustomizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomization: t.procedure
    .input(GetUICustomizationRequestSchema)
    .output(GetUICustomizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
