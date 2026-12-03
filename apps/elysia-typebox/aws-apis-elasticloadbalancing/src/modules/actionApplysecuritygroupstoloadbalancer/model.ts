import { t, type UnwrapSchema } from 'elysia'

export const ActionApplysecuritygroupstoloadbalancerModel = {
  GET_ApplySecurityGroupsToLoadBalancerQuery: t.Object({
    LoadBalancerName: t.String(),
    SecurityGroups: t.Array(t.String()),
    Action: t.Literal('ApplySecurityGroupsToLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_ApplySecurityGroupsToLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ApplySecurityGroupsToLoadBalancerQuery: t.Object({
    Action: t.Literal('ApplySecurityGroupsToLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_ApplySecurityGroupsToLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionApplysecuritygroupstoloadbalancerModel = {
  [k in keyof typeof ActionApplysecuritygroupstoloadbalancerModel]: UnwrapSchema<
    (typeof ActionApplysecuritygroupstoloadbalancerModel)[k]
  >
}
