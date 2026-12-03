import { t, type UnwrapSchema } from 'elysia'
import { PolicyDescriptorTypeSchema } from '../../components/schemas'

export const ActionAssumerolewithwebidentityModel = {
  GET_AssumeRoleWithWebIdentityQuery: t.Object({
    RoleArn: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
      minLength: 20,
      maxLength: 2048,
    }),
    RoleSessionName: t.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 64 }),
    WebIdentityToken: t.String({ minLength: 4, maxLength: 20000 }),
    ProviderId: t.Optional(t.String({ minLength: 4, maxLength: 2048 })),
    PolicyArns: t.Optional(t.Array(PolicyDescriptorTypeSchema)),
    Policy: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 2048,
      }),
    ),
    DurationSeconds: t.Optional(t.Integer({ minimum: 900, maximum: 43200 })),
    Action: t.Literal('AssumeRoleWithWebIdentity'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_AssumeRoleWithWebIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssumeRoleWithWebIdentityQuery: t.Object({
    Action: t.Literal('AssumeRoleWithWebIdentity'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_AssumeRoleWithWebIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssumerolewithwebidentityModel = {
  [k in keyof typeof ActionAssumerolewithwebidentityModel]: UnwrapSchema<
    (typeof ActionAssumerolewithwebidentityModel)[k]
  >
}
