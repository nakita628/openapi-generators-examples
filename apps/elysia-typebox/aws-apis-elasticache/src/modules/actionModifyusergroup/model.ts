import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyusergroupModel = {
  GET_ModifyUserGroupQuery: t.Object({
    UserGroupId: t.String(),
    UserIdsToAdd: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }), { minItems: 1 }),
    ),
    UserIdsToRemove: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }), { minItems: 1 }),
    ),
    Action: t.Literal('ModifyUserGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyUserGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyUserGroupQuery: t.Object({
    Action: t.Literal('ModifyUserGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyUserGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyusergroupModel = {
  [k in keyof typeof ActionModifyusergroupModel]: UnwrapSchema<
    (typeof ActionModifyusergroupModel)[k]
  >
}
