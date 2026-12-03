import { t, type UnwrapSchema } from 'elysia'

export const ActionRemovepermissionModel = {
  GET_RemovePermissionParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_RemovePermissionQuery: t.Object({
    Label: t.String(),
    Action: t.Literal('RemovePermission'),
    Version: t.Literal('2012-11-05'),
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
    Version: t.Literal('2012-11-05'),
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
