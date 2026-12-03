import { t, type UnwrapSchema } from 'elysia'

export const ActionCreategroupModel = {
  GET_CreateGroupQuery: t.Object({
    Path: t.Optional(
      t.String({
        pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
        minLength: 1,
        maxLength: 512,
      }),
    ),
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('CreateGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateGroupQuery: t.Object({
    Action: t.Literal('CreateGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreategroupModel = {
  [k in keyof typeof ActionCreategroupModel]: UnwrapSchema<(typeof ActionCreategroupModel)[k]>
}
