import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedHostIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeHostsRouter = t.router({
  getActionDescribeHosts: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'HostId?': type(type(DedicatedHostIdSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeHosts'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeHosts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeHosts'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
