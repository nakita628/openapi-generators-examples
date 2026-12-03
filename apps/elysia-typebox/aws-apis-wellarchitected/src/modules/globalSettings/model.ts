import { t, type UnwrapSchema } from 'elysia'

export const GlobalSettingsModel = {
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
    OrganizationSharingStatus: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description: 'The status of organization sharing settings.',
        default: undefined,
      }),
    ),
  }),
} as const

export type GlobalSettingsModel = {
  [k in keyof typeof GlobalSettingsModel]: UnwrapSchema<(typeof GlobalSettingsModel)[k]>
}
