import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachloadbalancertosubnetsModel = {
  GET_AttachLoadBalancerToSubnetsQuery: t.Object({
    LoadBalancerName: t.String(),
    Subnets: t.Array(t.String()),
    Action: t.Literal('AttachLoadBalancerToSubnets'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_AttachLoadBalancerToSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachLoadBalancerToSubnetsQuery: t.Object({
    Action: t.Literal('AttachLoadBalancerToSubnets'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_AttachLoadBalancerToSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachloadbalancertosubnetsModel = {
  [k in keyof typeof ActionAttachloadbalancertosubnetsModel]: UnwrapSchema<
    (typeof ActionAttachloadbalancertosubnetsModel)[k]
  >
}
