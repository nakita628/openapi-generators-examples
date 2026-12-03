import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribetargetgroupsModel = {
  GET_DescribeTargetGroupsQuery: t.Object({
    LoadBalancerArn: t.Optional(t.String()),
    TargetGroupArns: t.Optional(t.Array(t.String())),
    Names: t.Optional(t.Array(t.String())),
    Marker: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ minimum: 1, maximum: 400 })),
    Action: t.Literal('DescribeTargetGroups'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DescribeTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTargetGroupsQuery: t.Object({
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeTargetGroups'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DescribeTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetargetgroupsModel = {
  [k in keyof typeof ActionDescribetargetgroupsModel]: UnwrapSchema<
    (typeof ActionDescribetargetgroupsModel)[k]
  >
}
