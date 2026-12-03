import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeResourceServerRequestSchema,
  DescribeResourceServerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServer: t.procedure
    .input(DescribeResourceServerRequestSchema)
    .output(DescribeResourceServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
