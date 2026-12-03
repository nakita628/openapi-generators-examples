import { t, type UnwrapSchema } from 'elysia'

export const ActionPutuserpolicyModel = {
  GET_PutUserPolicyQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PolicyDocument: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 131072,
    }),
    Action: t.Literal('PutUserPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_PutUserPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutUserPolicyQuery: t.Object({
    Action: t.Literal('PutUserPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_PutUserPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutuserpolicyModel = {
  [k in keyof typeof ActionPutuserpolicyModel]: UnwrapSchema<(typeof ActionPutuserpolicyModel)[k]>
}
