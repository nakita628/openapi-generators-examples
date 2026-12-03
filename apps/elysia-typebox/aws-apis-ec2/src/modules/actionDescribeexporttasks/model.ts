import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeexporttasksModel = {
  GET_DescribeExportTasksQuery: t.Object({
    ExportTaskId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Action: t.Literal('DescribeExportTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeExportTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeExportTasksQuery: t.Object({
    Action: t.Literal('DescribeExportTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeExportTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeexporttasksModel = {
  [k in keyof typeof ActionDescribeexporttasksModel]: UnwrapSchema<
    (typeof ActionDescribeexporttasksModel)[k]
  >
}
