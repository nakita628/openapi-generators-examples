import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ImportImageTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImportImageTasksRouter = t.router({
  getActionDescribeImportImageTasks: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'ImportTaskId?': type(type(ImportImageTaskIdSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeImportImageTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImportImageTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeImportImageTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
