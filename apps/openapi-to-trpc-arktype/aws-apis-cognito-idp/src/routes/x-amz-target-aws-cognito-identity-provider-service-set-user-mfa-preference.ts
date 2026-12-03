import { initTRPC, TRPCError } from '@trpc/server'
import {
  SetUserMFAPreferenceRequestSchema,
  SetUserMFAPreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreference: t.procedure
    .input(SetUserMFAPreferenceRequestSchema)
    .output(SetUserMFAPreferenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
