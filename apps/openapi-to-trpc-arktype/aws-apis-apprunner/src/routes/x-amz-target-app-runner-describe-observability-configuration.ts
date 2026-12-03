import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeObservabilityConfigurationRequestSchema,
  DescribeObservabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeObservabilityConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDescribeObservabilityConfiguration: t.procedure
    .input(DescribeObservabilityConfigurationRequestSchema)
    .output(DescribeObservabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
