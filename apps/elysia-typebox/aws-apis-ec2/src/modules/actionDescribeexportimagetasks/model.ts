import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeexportimagetasksModel = {
  GET_DescribeExportImageTasksQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    ExportImageTaskId: t.Optional(t.Array(t.String())),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeExportImageTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeExportImageTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeExportImageTasksQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeExportImageTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeExportImageTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeexportimagetasksModel = {
  [k in keyof typeof ActionDescribeexportimagetasksModel]: UnwrapSchema<
    (typeof ActionDescribeexportimagetasksModel)[k]
  >
}
