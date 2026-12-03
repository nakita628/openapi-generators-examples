import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleterolepolicyModel = {
  GET_DeleteRolePolicyQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('DeleteRolePolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteRolePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteRolePolicyQuery: t.Object({
    Action: t.Literal('DeleteRolePolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteRolePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleterolepolicyModel = {
  [k in keyof typeof ActionDeleterolepolicyModel]: UnwrapSchema<
    (typeof ActionDeleterolepolicyModel)[k]
  >
}
