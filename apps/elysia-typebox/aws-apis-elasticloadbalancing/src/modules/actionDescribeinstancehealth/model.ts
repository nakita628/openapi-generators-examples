import { t, type UnwrapSchema } from 'elysia'
import { InstanceSchema } from '../../components/schemas'

export const ActionDescribeinstancehealthModel = {
  GET_DescribeInstanceHealthQuery: t.Object({
    LoadBalancerName: t.String(),
    Instances: t.Optional(t.Array(InstanceSchema)),
    Action: t.Literal('DescribeInstanceHealth'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DescribeInstanceHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstanceHealthQuery: t.Object({
    Action: t.Literal('DescribeInstanceHealth'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DescribeInstanceHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstancehealthModel = {
  [k in keyof typeof ActionDescribeinstancehealthModel]: UnwrapSchema<
    (typeof ActionDescribeinstancehealthModel)[k]
  >
}
