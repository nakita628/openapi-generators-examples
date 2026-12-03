import { t, type UnwrapSchema } from 'elysia'

export const UpdateAccountSettingsModel = {
  UpdateAccountSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountSettingsBody: t.Object({
    GroupLifecycleEventsDesiredStatus: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE'], {
        description:
          'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
        default: undefined,
      }),
    ),
  }),
} as const

export type UpdateAccountSettingsModel = {
  [k in keyof typeof UpdateAccountSettingsModel]: UnwrapSchema<
    (typeof UpdateAccountSettingsModel)[k]
  >
}
