import { t, type UnwrapSchema } from 'elysia'

export const AdReportTaskModel = {
  getReportTasksQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    report_task_statuses: t.Optional(t.String()),
  }),
  getReportTaskParams: t.Object({ report_task_id: t.String() }),
  deleteReportTaskParams: t.Object({ report_task_id: t.String() }),
} as const

export type AdReportTaskModel = {
  [k in keyof typeof AdReportTaskModel]: UnwrapSchema<(typeof AdReportTaskModel)[k]>
}
