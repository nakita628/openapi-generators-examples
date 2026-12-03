import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstancesRouter = t.router({
  getActionDescribeInstances: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'InstanceId?': type(type(InstanceIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstances: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
