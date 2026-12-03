import { t, type UnwrapSchema } from 'elysia'

export const ActionPutgrouppolicyModel = {
  GET_PutGroupPolicyQuery: t.Object({
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PolicyDocument: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 131072,
    }),
    Action: t.Literal('PutGroupPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_PutGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutGroupPolicyQuery: t.Object({
    Action: t.Literal('PutGroupPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_PutGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutgrouppolicyModel = {
  [k in keyof typeof ActionPutgrouppolicyModel]: UnwrapSchema<(typeof ActionPutgrouppolicyModel)[k]>
}
