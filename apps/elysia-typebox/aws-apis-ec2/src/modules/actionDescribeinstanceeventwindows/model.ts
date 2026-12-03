import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeinstanceeventwindowsModel = {
  GET_DescribeInstanceEventWindowsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceEventWindowId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 20, maximum: 500 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeInstanceEventWindows'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeInstanceEventWindowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstanceEventWindowsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeInstanceEventWindows'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeInstanceEventWindowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstanceeventwindowsModel = {
  [k in keyof typeof ActionDescribeinstanceeventwindowsModel]: UnwrapSchema<
    (typeof ActionDescribeinstanceeventwindowsModel)[k]
  >
}
