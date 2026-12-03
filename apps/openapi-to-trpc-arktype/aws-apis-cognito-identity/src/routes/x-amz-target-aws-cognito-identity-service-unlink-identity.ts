import { initTRPC, TRPCError } from '@trpc/server'
import { UnlinkIdentityInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUnlinkIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUnlinkIdentity: t.procedure
    .input(UnlinkIdentityInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
