import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatepolicyModel = {
  GET_CreatePolicyQuery: t.Object({
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Path: t.Optional(
      t.String({ pattern: '((/[A-Za-z0-9\\.,\\+@=_-]+)*)/', minLength: 1, maxLength: 512 }),
    ),
    PolicyDocument: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 131072,
    }),
    Description: t.Optional(t.String({ maxLength: 1000 })),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    Action: t.Literal('CreatePolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreatePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreatePolicyQuery: t.Object({
    Action: t.Literal('CreatePolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreatePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatepolicyModel = {
  [k in keyof typeof ActionCreatepolicyModel]: UnwrapSchema<(typeof ActionCreatepolicyModel)[k]>
}
