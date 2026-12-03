import { t, type UnwrapSchema } from 'elysia'

export const ActionAddpermissionModel = {
  GET_AddPermissionQuery: t.Object({
    TopicArn: t.String(),
    Label: t.String(),
    AWSAccountId: t.Array(t.String()),
    ActionName: t.Array(t.String()),
    Action: t.Literal('AddPermission'),
    Version: t.Literal('2010-03-31'),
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
    Version: t.Literal('2010-03-31'),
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
