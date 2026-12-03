import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverListfirewalldomainlistsModel = {
  ListFirewallDomainListsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFirewallDomainListsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.ListFirewallDomainLists'),
  }),
} as const

export type XAmzTargetRoute53resolverListfirewalldomainlistsModel = {
  [k in keyof typeof XAmzTargetRoute53resolverListfirewalldomainlistsModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverListfirewalldomainlistsModel)[k]
  >
}
