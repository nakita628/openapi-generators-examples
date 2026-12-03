import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeExportTasksRouter = t.router({
  getActionDescribeExportTasks: t.procedure
    .input(
      type({
        'ExportTaskIdentifier?': 'string',
        'SourceArn?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'Marker?': 'string',
        'MaxRecords?': 'number.integer >= 20 & number.integer <= 100',
        'SourceType?': "'SNAPSHOT' | 'CLUSTER'",
        Action: "'DescribeExportTasks'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeExportTasks: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeExportTasks'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
