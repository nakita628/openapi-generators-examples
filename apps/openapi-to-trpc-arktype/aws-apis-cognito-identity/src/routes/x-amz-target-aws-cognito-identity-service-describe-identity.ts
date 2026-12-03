import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeIdentityInputSchema, IdentityDescriptionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDescribeIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDescribeIdentity: t.procedure
    .input(DescribeIdentityInputSchema)
    .output(IdentityDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
