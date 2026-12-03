import { initTRPC, TRPCError } from '@trpc/server'
import {
  LookupDeveloperIdentityInputSchema,
  LookupDeveloperIdentityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentity: t.procedure
    .input(LookupDeveloperIdentityInputSchema)
    .output(LookupDeveloperIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
