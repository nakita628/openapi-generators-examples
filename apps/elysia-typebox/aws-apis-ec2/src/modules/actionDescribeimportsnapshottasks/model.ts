import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeimportsnapshottasksModel = {
  GET_DescribeImportSnapshotTasksQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    ImportTaskId: t.Optional(t.Array(t.String())),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeImportSnapshotTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeImportSnapshotTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeImportSnapshotTasksQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeImportSnapshotTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeImportSnapshotTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeimportsnapshottasksModel = {
  [k in keyof typeof ActionDescribeimportsnapshottasksModel]: UnwrapSchema<
    (typeof ActionDescribeimportsnapshottasksModel)[k]
  >
}
