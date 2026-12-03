import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetOpenIdTokenForDeveloperIdentityInputSchema,
  GetOpenIdTokenForDeveloperIdentityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityRouter = t.router(
  {
    postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity: t.procedure
      .input(GetOpenIdTokenForDeveloperIdentityInputSchema)
      .output(GetOpenIdTokenForDeveloperIdentityResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
