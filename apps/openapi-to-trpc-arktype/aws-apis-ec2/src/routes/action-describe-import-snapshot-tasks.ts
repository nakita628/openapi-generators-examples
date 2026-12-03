import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ImportSnapshotTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImportSnapshotTasksRouter = t.router({
  getActionDescribeImportSnapshotTasks: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'ImportTaskId?': type(type(ImportSnapshotTaskIdSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeImportSnapshotTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImportSnapshotTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeImportSnapshotTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
