import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateuserModel = {
  GET_UpdateUserQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    NewPath: t.Optional(
      t.String({
        pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
        minLength: 1,
        maxLength: 512,
      }),
    ),
    NewUserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })),
    Action: t.Literal('UpdateUser'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateUserQuery: t.Object({
    Action: t.Literal('UpdateUser'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateuserModel = {
  [k in keyof typeof ActionUpdateuserModel]: UnwrapSchema<(typeof ActionUpdateuserModel)[k]>
}
