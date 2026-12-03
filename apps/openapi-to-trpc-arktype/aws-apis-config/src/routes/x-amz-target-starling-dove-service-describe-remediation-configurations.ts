import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRemediationConfigurationsRequestSchema,
  DescribeRemediationConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationConfigurations: t.procedure
    .input(DescribeRemediationConfigurationsRequestSchema)
    .output(DescribeRemediationConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
