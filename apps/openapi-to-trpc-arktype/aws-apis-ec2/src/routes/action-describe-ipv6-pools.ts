import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, Ipv6PoolEc2IdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIpv6PoolsRouter = t.router({
  getActionDescribeIpv6Pools: t.procedure
    .input(
      type({
        'PoolId?': type(type(Ipv6PoolEc2IdSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeIpv6Pools'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIpv6Pools: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeIpv6Pools'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
