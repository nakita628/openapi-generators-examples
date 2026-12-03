import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverGetfirewallrulegroupassociationModel = {
  GetFirewallRuleGroupAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.GetFirewallRuleGroupAssociation'),
  }),
} as const

export type XAmzTargetRoute53resolverGetfirewallrulegroupassociationModel = {
  [k in keyof typeof XAmzTargetRoute53resolverGetfirewallrulegroupassociationModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverGetfirewallrulegroupassociationModel)[k]
  >
}
