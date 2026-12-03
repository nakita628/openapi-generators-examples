import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExportTaskIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeExportTasksRouter = t.router({
  getActionDescribeExportTasks: t.procedure
    .input(
      type({
        'ExportTaskId?': type(type(ExportTaskIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeExportTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeExportTasks: t.procedure
    .input(type({ Action: "'DescribeExportTasks'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
