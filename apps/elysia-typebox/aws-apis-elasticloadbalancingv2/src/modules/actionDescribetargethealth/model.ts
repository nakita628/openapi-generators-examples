import { t, type UnwrapSchema } from 'elysia'
import { TargetDescriptionSchema } from '../../components/schemas'

export const ActionDescribetargethealthModel = {
  GET_DescribeTargetHealthQuery: t.Object({
    TargetGroupArn: t.String(),
    Targets: t.Optional(t.Array(TargetDescriptionSchema)),
    Action: t.Literal('DescribeTargetHealth'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DescribeTargetHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTargetHealthQuery: t.Object({
    Action: t.Literal('DescribeTargetHealth'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DescribeTargetHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetargethealthModel = {
  [k in keyof typeof ActionDescribetargethealthModel]: UnwrapSchema<
    (typeof ActionDescribetargethealthModel)[k]
  >
}
