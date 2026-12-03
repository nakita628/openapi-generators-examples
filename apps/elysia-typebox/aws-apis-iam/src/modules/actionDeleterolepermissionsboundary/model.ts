import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleterolepermissionsboundaryModel = {
  GET_DeleteRolePermissionsBoundaryQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Action: t.Literal('DeleteRolePermissionsBoundary'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteRolePermissionsBoundaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteRolePermissionsBoundaryQuery: t.Object({
    Action: t.Literal('DeleteRolePermissionsBoundary'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteRolePermissionsBoundaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleterolepermissionsboundaryModel = {
  [k in keyof typeof ActionDeleterolepermissionsboundaryModel]: UnwrapSchema<
    (typeof ActionDeleterolepermissionsboundaryModel)[k]
  >
}
