import { t, type UnwrapSchema } from 'elysia'

export const ActionDecodeauthorizationmessageModel = {
  GET_DecodeAuthorizationMessageQuery: t.Object({
    EncodedMessage: t.String({ minLength: 1, maxLength: 10240 }),
    Action: t.Literal('DecodeAuthorizationMessage'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_DecodeAuthorizationMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DecodeAuthorizationMessageQuery: t.Object({
    Action: t.Literal('DecodeAuthorizationMessage'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_DecodeAuthorizationMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDecodeauthorizationmessageModel = {
  [k in keyof typeof ActionDecodeauthorizationmessageModel]: UnwrapSchema<
    (typeof ActionDecodeauthorizationmessageModel)[k]
  >
}
