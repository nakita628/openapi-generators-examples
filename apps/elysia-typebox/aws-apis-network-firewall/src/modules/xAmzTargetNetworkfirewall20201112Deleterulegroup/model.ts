import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetNetworkfirewall20201112DeleterulegroupModel = {
  DeleteRuleGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('NetworkFirewall_20201112.DeleteRuleGroup'),
  }),
} as const

export type XAmzTargetNetworkfirewall20201112DeleterulegroupModel = {
  [k in keyof typeof XAmzTargetNetworkfirewall20201112DeleterulegroupModel]: UnwrapSchema<
    (typeof XAmzTargetNetworkfirewall20201112DeleterulegroupModel)[k]
  >
}
