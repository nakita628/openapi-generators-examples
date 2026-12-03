import { initTRPC, TRPCError } from '@trpc/server'
import {
  SetUserPoolMfaConfigRequestSchema,
  SetUserPoolMfaConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfig: t.procedure
    .input(SetUserPoolMfaConfigRequestSchema)
    .output(SetUserPoolMfaConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
