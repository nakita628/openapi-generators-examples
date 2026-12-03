import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeexporttasksModel = {
  GET_DescribeExportTasksQuery: t.Object({
    ExportTaskIdentifier: t.Optional(t.String()),
    SourceArn: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ minimum: 20, maximum: 100 })),
    SourceType: t.Optional(t.UnionEnum(['SNAPSHOT', 'CLUSTER'], { default: undefined })),
    Action: t.Literal('DescribeExportTasks'),
    Version: t.Literal('2014-10-31'),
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
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeExportTasks'),
    Version: t.Literal('2014-10-31'),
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
