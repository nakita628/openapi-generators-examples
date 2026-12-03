import { t, type UnwrapSchema } from 'elysia'

export const DeletepermissionversionPermissionarnPermissionversionModel = {
  DeletePermissionVersionQuery: t.Object({
    permissionArn: t.String(),
    permissionVersion: t.Integer({ maximum: 9007199254740991 }),
    clientToken: t.Optional(t.String()),
  }),
  DeletePermissionVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeletepermissionversionPermissionarnPermissionversionModel = {
  [k in keyof typeof DeletepermissionversionPermissionarnPermissionversionModel]: UnwrapSchema<
    (typeof DeletepermissionversionPermissionarnPermissionversionModel)[k]
  >
}
