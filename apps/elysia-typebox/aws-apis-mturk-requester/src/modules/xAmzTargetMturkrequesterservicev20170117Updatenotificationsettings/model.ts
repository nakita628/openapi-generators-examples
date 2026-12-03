import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMturkrequesterservicev20170117UpdatenotificationsettingsModel = {
  UpdateNotificationSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MTurkRequesterServiceV20170117.UpdateNotificationSettings'),
  }),
} as const

export type XAmzTargetMturkrequesterservicev20170117UpdatenotificationsettingsModel = {
  [
    k in keyof typeof XAmzTargetMturkrequesterservicev20170117UpdatenotificationsettingsModel
  ]: UnwrapSchema<
    (typeof XAmzTargetMturkrequesterservicev20170117UpdatenotificationsettingsModel)[k]
  >
}
