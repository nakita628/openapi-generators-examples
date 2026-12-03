import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwswaf20190729ListavailablemanagedrulegroupsModel = {
  ListAvailableManagedRuleGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSWAF_20190729.ListAvailableManagedRuleGroups'),
  }),
} as const

export type XAmzTargetAwswaf20190729ListavailablemanagedrulegroupsModel = {
  [k in keyof typeof XAmzTargetAwswaf20190729ListavailablemanagedrulegroupsModel]: UnwrapSchema<
    (typeof XAmzTargetAwswaf20190729ListavailablemanagedrulegroupsModel)[k]
  >
}
