import { initTRPC, TRPCError } from '@trpc/server'
import { IdentityPoolSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPool: t.procedure
    .input(IdentityPoolSchema)
    .output(IdentityPoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
