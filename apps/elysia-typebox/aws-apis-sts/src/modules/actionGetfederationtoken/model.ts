import { t, type UnwrapSchema } from 'elysia'
import { PolicyDescriptorTypeSchema, TagSchema } from '../../components/schemas'

export const ActionGetfederationtokenModel = {
  GET_GetFederationTokenQuery: t.Object({
    Name: t.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 32 }),
    Policy: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 2048,
      }),
    ),
    PolicyArns: t.Optional(t.Array(PolicyDescriptorTypeSchema)),
    DurationSeconds: t.Optional(t.Integer({ minimum: 900, maximum: 129600 })),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    Action: t.Literal('GetFederationToken'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_GetFederationTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetFederationTokenQuery: t.Object({
    Action: t.Literal('GetFederationToken'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_GetFederationTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetfederationtokenModel = {
  [k in keyof typeof ActionGetfederationtokenModel]: UnwrapSchema<
    (typeof ActionGetfederationtokenModel)[k]
  >
}
