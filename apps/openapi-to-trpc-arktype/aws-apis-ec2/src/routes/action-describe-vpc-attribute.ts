import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeVpcAttributeRouter = t.router({
  getActionDescribeVpcAttribute: t.procedure
    .input(
      type({
        Attribute: "'enableDnsSupport' | 'enableDnsHostnames' | 'enableNetworkAddressUsageMetrics'",
        VpcId: 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeVpcAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcAttribute: t.procedure
    .input(type({ Action: "'DescribeVpcAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
