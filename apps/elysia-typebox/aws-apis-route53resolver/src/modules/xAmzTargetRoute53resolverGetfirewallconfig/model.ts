import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverGetfirewallconfigModel = {
  GetFirewallConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.GetFirewallConfig'),
  }),
} as const

export type XAmzTargetRoute53resolverGetfirewallconfigModel = {
  [k in keyof typeof XAmzTargetRoute53resolverGetfirewallconfigModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverGetfirewallconfigModel)[k]
  >
}
