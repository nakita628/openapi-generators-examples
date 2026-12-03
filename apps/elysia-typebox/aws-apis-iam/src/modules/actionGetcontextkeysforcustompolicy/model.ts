import { t, type UnwrapSchema } from 'elysia'

export const ActionGetcontextkeysforcustompolicyModel = {
  GET_GetContextKeysForCustomPolicyQuery: t.Object({
    PolicyInputList: t.Array(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 131072,
      }),
    ),
    Action: t.Literal('GetContextKeysForCustomPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetContextKeysForCustomPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetContextKeysForCustomPolicyQuery: t.Object({
    Action: t.Literal('GetContextKeysForCustomPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetContextKeysForCustomPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetcontextkeysforcustompolicyModel = {
  [k in keyof typeof ActionGetcontextkeysforcustompolicyModel]: UnwrapSchema<
    (typeof ActionGetcontextkeysforcustompolicyModel)[k]
  >
}
