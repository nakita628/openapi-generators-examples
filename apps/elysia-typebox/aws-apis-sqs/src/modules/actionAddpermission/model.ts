import { t, type UnwrapSchema } from 'elysia'

export const ActionAddpermissionModel = {
  GET_AddPermissionParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_AddPermissionQuery: t.Object({
    Label: t.String(),
    AWSAccountIds: t.Array(t.String()),
    Actions: t.Array(t.String()),
    Action: t.Literal('AddPermission'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_AddPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AddPermissionQuery: t.Object({
    Action: t.Literal('AddPermission'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_AddPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAddpermissionModel = {
  [k in keyof typeof ActionAddpermissionModel]: UnwrapSchema<(typeof ActionAddpermissionModel)[k]>
}
