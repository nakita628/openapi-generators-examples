import { initTRPC, TRPCError } from '@trpc/server'
import { UnlinkDeveloperIdentityInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentity: t.procedure
    .input(UnlinkDeveloperIdentityInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
