import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRouterConfigurationRequestSchema,
  DescribeRouterConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeRouterConfigurationRouter = t.router({
  postXAmzTargetOvertureServiceDescribeRouterConfiguration: t.procedure
    .input(DescribeRouterConfigurationRequestSchema)
    .output(DescribeRouterConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
