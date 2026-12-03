import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ReplaceRootVolumeTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReplaceRootVolumeTasksRouter = t.router({
  getActionDescribeReplaceRootVolumeTasks: t.procedure
    .input(
      type({
        'ReplaceRootVolumeTaskId?': type(
          type(ReplaceRootVolumeTaskIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 50',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeReplaceRootVolumeTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReplaceRootVolumeTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeReplaceRootVolumeTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
