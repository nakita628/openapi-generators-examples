import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverGetfirewallrulegrouppolicyModel = {
  GetFirewallRuleGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.GetFirewallRuleGroupPolicy'),
  }),
} as const

export type XAmzTargetRoute53resolverGetfirewallrulegrouppolicyModel = {
  [k in keyof typeof XAmzTargetRoute53resolverGetfirewallrulegrouppolicyModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverGetfirewallrulegrouppolicyModel)[k]
  >
}
