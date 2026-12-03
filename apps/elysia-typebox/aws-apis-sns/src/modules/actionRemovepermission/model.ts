import { t, type UnwrapSchema } from 'elysia'

export const ActionRemovepermissionModel = {
  GET_RemovePermissionQuery: t.Object({
    TopicArn: t.String(),
    Label: t.String(),
    Action: t.Literal('RemovePermission'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_RemovePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemovePermissionQuery: t.Object({
    Action: t.Literal('RemovePermission'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_RemovePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemovepermissionModel = {
  [k in keyof typeof ActionRemovepermissionModel]: UnwrapSchema<
    (typeof ActionRemovepermissionModel)[k]
  >
}
