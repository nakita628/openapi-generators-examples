import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, InstanceEventWindowIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceEventWindowsRouter = t.router({
  getActionDescribeInstanceEventWindows: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'InstanceEventWindowId?': type(type(InstanceEventWindowIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 20 & number.integer <= 500',
        'NextToken?': 'string',
        Action: "'DescribeInstanceEventWindows'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceEventWindows: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeInstanceEventWindows'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
