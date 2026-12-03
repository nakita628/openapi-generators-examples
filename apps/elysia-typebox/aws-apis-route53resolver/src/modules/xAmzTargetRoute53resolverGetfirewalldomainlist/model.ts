import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverGetfirewalldomainlistModel = {
  GetFirewallDomainListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.GetFirewallDomainList'),
  }),
} as const

export type XAmzTargetRoute53resolverGetfirewalldomainlistModel = {
  [k in keyof typeof XAmzTargetRoute53resolverGetfirewalldomainlistModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverGetfirewalldomainlistModel)[k]
  >
}
