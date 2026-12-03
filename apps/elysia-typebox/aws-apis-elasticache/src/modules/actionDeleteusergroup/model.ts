import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteusergroupModel = {
  GET_DeleteUserGroupQuery: t.Object({
    UserGroupId: t.String(),
    Action: t.Literal('DeleteUserGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteUserGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteUserGroupQuery: t.Object({
    Action: t.Literal('DeleteUserGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteUserGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteusergroupModel = {
  [k in keyof typeof ActionDeleteusergroupModel]: UnwrapSchema<
    (typeof ActionDeleteusergroupModel)[k]
  >
}
