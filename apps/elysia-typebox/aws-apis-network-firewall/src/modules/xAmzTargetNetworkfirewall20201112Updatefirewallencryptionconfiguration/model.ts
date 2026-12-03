import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetNetworkfirewall20201112UpdatefirewallencryptionconfigurationModel = {
  UpdateFirewallEncryptionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'),
  }),
} as const

export type XAmzTargetNetworkfirewall20201112UpdatefirewallencryptionconfigurationModel = {
  [
    k in keyof typeof XAmzTargetNetworkfirewall20201112UpdatefirewallencryptionconfigurationModel
  ]: UnwrapSchema<
    (typeof XAmzTargetNetworkfirewall20201112UpdatefirewallencryptionconfigurationModel)[k]
  >
}
