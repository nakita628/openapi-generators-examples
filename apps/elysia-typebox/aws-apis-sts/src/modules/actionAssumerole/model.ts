import { t, type UnwrapSchema } from 'elysia'
import {
  PolicyDescriptorTypeSchema,
  ProvidedContextSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionAssumeroleModel = {
  GET_AssumeRoleQuery: t.Object({
    RoleArn: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
      minLength: 20,
      maxLength: 2048,
    }),
    RoleSessionName: t.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 64 }),
    PolicyArns: t.Optional(t.Array(PolicyDescriptorTypeSchema)),
    Policy: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 2048,
      }),
    ),
    DurationSeconds: t.Optional(t.Integer({ minimum: 900, maximum: 43200 })),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    TransitiveTagKeys: t.Optional(
      t.Array(
        t.String({ pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+', minLength: 1, maxLength: 128 }),
        { maxItems: 50 },
      ),
    ),
    ExternalId: t.Optional(
      t.String({ pattern: '[\\w+=,.@:\\/-]*', minLength: 2, maxLength: 1224 }),
    ),
    SerialNumber: t.Optional(t.String({ pattern: '[\\w+=/:,.@-]*', minLength: 9, maxLength: 256 })),
    TokenCode: t.Optional(t.String({ pattern: '[\\d]*', minLength: 6, maxLength: 6 })),
    SourceIdentity: t.Optional(t.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 64 })),
    ProvidedContexts: t.Optional(t.Array(ProvidedContextSchema, { maxItems: 5 })),
    Action: t.Literal('AssumeRole'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_AssumeRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssumeRoleQuery: t.Object({
    Action: t.Literal('AssumeRole'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_AssumeRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssumeroleModel = {
  [k in keyof typeof ActionAssumeroleModel]: UnwrapSchema<(typeof ActionAssumeroleModel)[k]>
}
