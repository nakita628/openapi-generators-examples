import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEC2InstanceLimitsInputSchema,
  DescribeEC2InstanceLimitsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeEC2InstanceLimitsRouter = t.router({
  postXAmzTargetGameLiftDescribeEC2InstanceLimits: t.procedure
    .input(DescribeEC2InstanceLimitsInputSchema)
    .output(DescribeEC2InstanceLimitsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
