import { t, type UnwrapSchema } from 'elysia'

export const ActionGetsessiontokenModel = {
  GET_GetSessionTokenQuery: t.Object({
    DurationSeconds: t.Optional(t.Integer({ minimum: 900, maximum: 129600 })),
    SerialNumber: t.Optional(t.String({ pattern: '[\\w+=/:,.@-]*', minLength: 9, maxLength: 256 })),
    TokenCode: t.Optional(t.String({ pattern: '[\\d]*', minLength: 6, maxLength: 6 })),
    Action: t.Literal('GetSessionToken'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_GetSessionTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSessionTokenQuery: t.Object({
    Action: t.Literal('GetSessionToken'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_GetSessionTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsessiontokenModel = {
  [k in keyof typeof ActionGetsessiontokenModel]: UnwrapSchema<
    (typeof ActionGetsessiontokenModel)[k]
  >
}
