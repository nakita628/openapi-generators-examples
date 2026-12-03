import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsfms20180101DisassociatethirdpartyfirewallModel = {
  DisassociateThirdPartyFirewallHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSFMS_20180101.DisassociateThirdPartyFirewall'),
  }),
} as const

export type XAmzTargetAwsfms20180101DisassociatethirdpartyfirewallModel = {
  [k in keyof typeof XAmzTargetAwsfms20180101DisassociatethirdpartyfirewallModel]: UnwrapSchema<
    (typeof XAmzTargetAwsfms20180101DisassociatethirdpartyfirewallModel)[k]
  >
}
