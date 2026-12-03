import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachloadbalancerfromsubnetsModel = {
  GET_DetachLoadBalancerFromSubnetsQuery: t.Object({
    LoadBalancerName: t.String(),
    Subnets: t.Array(t.String()),
    Action: t.Literal('DetachLoadBalancerFromSubnets'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DetachLoadBalancerFromSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachLoadBalancerFromSubnetsQuery: t.Object({
    Action: t.Literal('DetachLoadBalancerFromSubnets'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DetachLoadBalancerFromSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachloadbalancerfromsubnetsModel = {
  [k in keyof typeof ActionDetachloadbalancerfromsubnetsModel]: UnwrapSchema<
    (typeof ActionDetachloadbalancerfromsubnetsModel)[k]
  >
}
