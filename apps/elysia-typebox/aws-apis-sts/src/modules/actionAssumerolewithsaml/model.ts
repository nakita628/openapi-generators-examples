import { t, type UnwrapSchema } from 'elysia'
import { PolicyDescriptorTypeSchema } from '../../components/schemas'

export const ActionAssumerolewithsamlModel = {
  GET_AssumeRoleWithSAMLQuery: t.Object({
    RoleArn: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
      minLength: 20,
      maxLength: 2048,
    }),
    PrincipalArn: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
      minLength: 20,
      maxLength: 2048,
    }),
    SAMLAssertion: t.String({ minLength: 4, maxLength: 100000 }),
    PolicyArns: t.Optional(t.Array(PolicyDescriptorTypeSchema)),
    Policy: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 2048,
      }),
    ),
    DurationSeconds: t.Optional(t.Integer({ minimum: 900, maximum: 43200 })),
    Action: t.Literal('AssumeRoleWithSAML'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_AssumeRoleWithSAMLHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssumeRoleWithSAMLQuery: t.Object({
    Action: t.Literal('AssumeRoleWithSAML'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_AssumeRoleWithSAMLHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssumerolewithsamlModel = {
  [k in keyof typeof ActionAssumerolewithsamlModel]: UnwrapSchema<
    (typeof ActionAssumerolewithsamlModel)[k]
  >
}
