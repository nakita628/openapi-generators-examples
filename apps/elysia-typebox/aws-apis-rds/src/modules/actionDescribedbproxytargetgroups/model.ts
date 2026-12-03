import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbproxytargetgroupsModel = {
  GET_DescribeDBProxyTargetGroupsQuery: t.Object({
    DBProxyName: t.String(),
    TargetGroupName: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ minimum: 20, maximum: 100 })),
    Action: t.Literal('DescribeDBProxyTargetGroups'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBProxyTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBProxyTargetGroupsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBProxyTargetGroups'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBProxyTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbproxytargetgroupsModel = {
  [k in keyof typeof ActionDescribedbproxytargetgroupsModel]: UnwrapSchema<
    (typeof ActionDescribedbproxytargetgroupsModel)[k]
  >
}
