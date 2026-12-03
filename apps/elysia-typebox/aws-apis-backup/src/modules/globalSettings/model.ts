import { t, type UnwrapSchema } from 'elysia'
import { GlobalSettingsValueSchema } from '../../components/schemas'

export const GlobalSettingsModel = {
  DescribeGlobalSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGlobalSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGlobalSettingsBody: t.Object({
    GlobalSettings: t.Optional(
      t.Record(t.String(), GlobalSettingsValueSchema, {
        description:
          'A value for <code>isCrossAccountBackupEnabled</code> and a Region. Example: <code>update-global-settings --global-settings isCrossAccountBackupEnabled=false --region us-west-2</code>.',
      }),
    ),
  }),
} as const

export type GlobalSettingsModel = {
  [k in keyof typeof GlobalSettingsModel]: UnwrapSchema<(typeof GlobalSettingsModel)[k]>
}
