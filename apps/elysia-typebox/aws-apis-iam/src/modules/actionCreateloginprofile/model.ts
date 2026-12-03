import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateloginprofileModel = {
  GET_CreateLoginProfileQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Password: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 128,
    }),
    PasswordResetRequired: t.Optional(t.Boolean()),
    Action: t.Literal('CreateLoginProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateLoginProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLoginProfileQuery: t.Object({
    Action: t.Literal('CreateLoginProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateLoginProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateloginprofileModel = {
  [k in keyof typeof ActionCreateloginprofileModel]: UnwrapSchema<
    (typeof ActionCreateloginprofileModel)[k]
  >
}
