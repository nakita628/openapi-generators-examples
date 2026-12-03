import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAutoScalingConfigurationRequestSchema,
  DescribeAutoScalingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeAutoScalingConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDescribeAutoScalingConfiguration: t.procedure
    .input(DescribeAutoScalingConfigurationRequestSchema)
    .output(DescribeAutoScalingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
