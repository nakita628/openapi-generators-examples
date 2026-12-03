import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteservicelinkedroleModel = {
  GET_DeleteServiceLinkedRoleQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Action: t.Literal('DeleteServiceLinkedRole'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteServiceLinkedRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteServiceLinkedRoleQuery: t.Object({
    Action: t.Literal('DeleteServiceLinkedRole'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteServiceLinkedRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteservicelinkedroleModel = {
  [k in keyof typeof ActionDeleteservicelinkedroleModel]: UnwrapSchema<
    (typeof ActionDeleteservicelinkedroleModel)[k]
  >
}
