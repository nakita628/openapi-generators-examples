import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateaccesskeyModel = {
  GET_CreateAccessKeyQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    Action: t.Literal('CreateAccessKey'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateAccessKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateAccessKeyQuery: t.Object({
    Action: t.Literal('CreateAccessKey'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateAccessKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateaccesskeyModel = {
  [k in keyof typeof ActionCreateaccesskeyModel]: UnwrapSchema<
    (typeof ActionCreateaccesskeyModel)[k]
  >
}
