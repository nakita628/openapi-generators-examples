import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverImportfirewalldomainsModel = {
  ImportFirewallDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.ImportFirewallDomains'),
  }),
} as const

export type XAmzTargetRoute53resolverImportfirewalldomainsModel = {
  [k in keyof typeof XAmzTargetRoute53resolverImportfirewalldomainsModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverImportfirewalldomainsModel)[k]
  >
}
