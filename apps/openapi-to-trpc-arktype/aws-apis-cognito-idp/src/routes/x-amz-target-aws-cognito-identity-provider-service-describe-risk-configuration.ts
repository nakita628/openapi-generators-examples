import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRiskConfigurationRequestSchema,
  DescribeRiskConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfiguration: t.procedure
    .input(DescribeRiskConfigurationRequestSchema)
    .output(DescribeRiskConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
