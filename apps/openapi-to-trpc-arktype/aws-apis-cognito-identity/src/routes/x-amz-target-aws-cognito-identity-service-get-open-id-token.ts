import { initTRPC, TRPCError } from '@trpc/server'
import { GetOpenIdTokenInputSchema, GetOpenIdTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetOpenIdToken: t.procedure
    .input(GetOpenIdTokenInputSchema)
    .output(GetOpenIdTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
