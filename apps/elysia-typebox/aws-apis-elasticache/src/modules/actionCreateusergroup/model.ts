import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateusergroupModel = {
  GET_CreateUserGroupQuery: t.Object({
    UserGroupId: t.String(),
    Engine: t.String({ pattern: '[a-zA-Z]*' }),
    UserIds: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }), { minItems: 1 }),
    ),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateUserGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateUserGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateUserGroupQuery: t.Object({
    Action: t.Literal('CreateUserGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateUserGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateusergroupModel = {
  [k in keyof typeof ActionCreateusergroupModel]: UnwrapSchema<
    (typeof ActionCreateusergroupModel)[k]
  >
}
