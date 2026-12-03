import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSecurityConfigurationInputSchema,
  DescribeSecurityConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeSecurityConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeSecurityConfiguration: t.procedure
    .input(DescribeSecurityConfigurationInputSchema)
    .output(DescribeSecurityConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
