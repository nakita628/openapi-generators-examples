import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceInputSchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUntagResourceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUntagResource: t.procedure
    .input(UntagResourceInputSchema)
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
