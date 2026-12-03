import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExportImageTaskIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeExportImageTasksRouter = t.router({
  getActionDescribeExportImageTasks: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'ExportImageTaskId?': type(type(ExportImageTaskIdSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 500',
        'NextToken?': 'string',
        Action: "'DescribeExportImageTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeExportImageTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeExportImageTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
