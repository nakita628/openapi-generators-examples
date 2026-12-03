import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverListfirewallrulegroupsModel = {
  ListFirewallRuleGroupsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFirewallRuleGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.ListFirewallRuleGroups'),
  }),
} as const

export type XAmzTargetRoute53resolverListfirewallrulegroupsModel = {
  [k in keyof typeof XAmzTargetRoute53resolverListfirewallrulegroupsModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverListfirewallrulegroupsModel)[k]
  >
}
