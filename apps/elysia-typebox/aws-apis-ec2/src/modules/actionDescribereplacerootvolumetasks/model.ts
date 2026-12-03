import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribereplacerootvolumetasksModel = {
  GET_DescribeReplaceRootVolumeTasksQuery: t.Object({
    ReplaceRootVolumeTaskId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    NextToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeReplaceRootVolumeTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeReplaceRootVolumeTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReplaceRootVolumeTasksQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeReplaceRootVolumeTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeReplaceRootVolumeTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereplacerootvolumetasksModel = {
  [k in keyof typeof ActionDescribereplacerootvolumetasksModel]: UnwrapSchema<
    (typeof ActionDescribereplacerootvolumetasksModel)[k]
  >
}
