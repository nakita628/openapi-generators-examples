import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelimagelaunchpermissionModel = {
  GET_CancelImageLaunchPermissionQuery: t.Object({
    ImageId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CancelImageLaunchPermission'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelImageLaunchPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelImageLaunchPermissionQuery: t.Object({
    Action: t.Literal('CancelImageLaunchPermission'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelImageLaunchPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelimagelaunchpermissionModel = {
  [k in keyof typeof ActionCancelimagelaunchpermissionModel]: UnwrapSchema<
    (typeof ActionCancelimagelaunchpermissionModel)[k]
  >
}
