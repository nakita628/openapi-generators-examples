import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateReportTaskSchema,
  ReportTaskPagedCollectionSchema,
  ReportTaskSchema,
} from '../components'

const t = initTRPC.create()

export const adReportTaskRouter = t.router({
  getAdReportTask: t.procedure
    .input(type({ 'limit?': 'string', 'offset?': 'string', 'report_task_statuses?': 'string' }))
    .output(ReportTaskPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdReportTask: t.procedure
    .input(
      CreateReportTaskSchema.describe('The container for the fields that define the report task.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdReportTaskReportTaskId: t.procedure
    .input(type({ report_task_id: 'string' }))
    .output(ReportTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdReportTaskReportTaskId: t.procedure
    .input(type({ report_task_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
