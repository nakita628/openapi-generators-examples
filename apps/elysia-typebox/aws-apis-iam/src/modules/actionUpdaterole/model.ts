import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateroleModel = {
  GET_UpdateRoleQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Description: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*',
        maxLength: 1000,
      }),
    ),
    MaxSessionDuration: t.Optional(t.Integer({ minimum: 3600, maximum: 43200 })),
    Action: t.Literal('UpdateRole'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateRoleQuery: t.Object({
    Action: t.Literal('UpdateRole'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateroleModel = {
  [k in keyof typeof ActionUpdateroleModel]: UnwrapSchema<(typeof ActionUpdateroleModel)[k]>
}
