import { t, type UnwrapSchema } from 'elysia'

export const ActionGetuserModel = {
  GET_GetUserQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    Action: t.Literal('GetUser'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetUserQuery: t.Object({ Action: t.Literal('GetUser'), Version: t.Literal('2010-05-08') }),
  POST_GetUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetuserModel = {
  [k in keyof typeof ActionGetuserModel]: UnwrapSchema<(typeof ActionGetuserModel)[k]>
}
