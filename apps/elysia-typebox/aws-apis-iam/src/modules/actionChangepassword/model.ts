import { t, type UnwrapSchema } from 'elysia'

export const ActionChangepasswordModel = {
  GET_ChangePasswordQuery: t.Object({
    OldPassword: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 128,
    }),
    NewPassword: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 128,
    }),
    Action: t.Literal('ChangePassword'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ChangePasswordHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ChangePasswordQuery: t.Object({
    Action: t.Literal('ChangePassword'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ChangePasswordHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionChangepasswordModel = {
  [k in keyof typeof ActionChangepasswordModel]: UnwrapSchema<(typeof ActionChangepasswordModel)[k]>
}
