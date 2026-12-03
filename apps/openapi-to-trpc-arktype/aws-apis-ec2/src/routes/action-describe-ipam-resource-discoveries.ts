import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIpamResourceDiscoveriesRouter = t.router({
  getActionDescribeIpamResourceDiscoveries: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'IpamResourceDiscoveryId?': type(type(StringSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeIpamResourceDiscoveries'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIpamResourceDiscoveries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeIpamResourceDiscoveries'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
