import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIdentityPoolInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPool: t.procedure
    .input(DeleteIdentityPoolInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
