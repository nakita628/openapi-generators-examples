import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatesamlproviderModel = {
  GET_CreateSAMLProviderQuery: t.Object({
    SAMLMetadataDocument: t.String({ minLength: 1000, maxLength: 10000000 }),
    Name: t.String({ pattern: '[\\w._-]+', minLength: 1, maxLength: 128 }),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    Action: t.Literal('CreateSAMLProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateSAMLProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSAMLProviderQuery: t.Object({
    Action: t.Literal('CreateSAMLProvider'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateSAMLProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesamlproviderModel = {
  [k in keyof typeof ActionCreatesamlproviderModel]: UnwrapSchema<
    (typeof ActionCreatesamlproviderModel)[k]
  >
}
