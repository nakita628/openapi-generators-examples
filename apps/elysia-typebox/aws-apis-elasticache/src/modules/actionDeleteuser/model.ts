import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteuserModel = {
  GET_DeleteUserQuery: t.Object({
    UserId: t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }),
    Action: t.Literal('DeleteUser'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteUserQuery: t.Object({
    Action: t.Literal('DeleteUser'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteuserModel = {
  [k in keyof typeof ActionDeleteuserModel]: UnwrapSchema<(typeof ActionDeleteuserModel)[k]>
}
