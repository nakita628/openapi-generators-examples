import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, Ipv4PoolCoipIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCoipPoolsRouter = t.router({
  getActionDescribeCoipPools: t.procedure
    .input(
      type({
        'PoolId?': type(type(Ipv4PoolCoipIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeCoipPools'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCoipPools: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeCoipPools'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
