import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribetargetgroupattributesModel = {
  GET_DescribeTargetGroupAttributesQuery: t.Object({
    TargetGroupArn: t.String(),
    Action: t.Literal('DescribeTargetGroupAttributes'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DescribeTargetGroupAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTargetGroupAttributesQuery: t.Object({
    Action: t.Literal('DescribeTargetGroupAttributes'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DescribeTargetGroupAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetargetgroupattributesModel = {
  [k in keyof typeof ActionDescribetargetgroupattributesModel]: UnwrapSchema<
    (typeof ActionDescribetargetgroupattributesModel)[k]
  >
}
