import { t, type UnwrapSchema } from 'elysia'
import { PolicyAttributeSchema } from '../../components/schemas'

export const ActionCreateloadbalancerpolicyModel = {
  GET_CreateLoadBalancerPolicyQuery: t.Object({
    LoadBalancerName: t.String(),
    PolicyName: t.String(),
    PolicyTypeName: t.String(),
    PolicyAttributes: t.Optional(t.Array(PolicyAttributeSchema)),
    Action: t.Literal('CreateLoadBalancerPolicy'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_CreateLoadBalancerPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLoadBalancerPolicyQuery: t.Object({
    Action: t.Literal('CreateLoadBalancerPolicy'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_CreateLoadBalancerPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateloadbalancerpolicyModel = {
  [k in keyof typeof ActionCreateloadbalancerpolicyModel]: UnwrapSchema<
    (typeof ActionCreateloadbalancerpolicyModel)[k]
  >
}
