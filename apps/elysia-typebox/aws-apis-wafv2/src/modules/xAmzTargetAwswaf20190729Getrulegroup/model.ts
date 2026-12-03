import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwswaf20190729GetrulegroupModel = {
  GetRuleGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSWAF_20190729.GetRuleGroup'),
  }),
} as const

export type XAmzTargetAwswaf20190729GetrulegroupModel = {
  [k in keyof typeof XAmzTargetAwswaf20190729GetrulegroupModel]: UnwrapSchema<
    (typeof XAmzTargetAwswaf20190729GetrulegroupModel)[k]
  >
}
