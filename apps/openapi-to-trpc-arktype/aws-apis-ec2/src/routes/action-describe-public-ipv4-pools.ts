import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, Ipv4PoolEc2IdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePublicIpv4PoolsRouter = t.router({
  getActionDescribePublicIpv4Pools: t.procedure
    .input(
      type({
        'PoolId?': type(type(Ipv4PoolEc2IdSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 10',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribePublicIpv4Pools'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePublicIpv4Pools: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribePublicIpv4Pools'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
