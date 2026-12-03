import { t, type UnwrapSchema } from 'elysia'

export const ActionGetaccesskeylastusedModel = {
  GET_GetAccessKeyLastUsedQuery: t.Object({
    AccessKeyId: t.String({ pattern: '[\\w]+', minLength: 16, maxLength: 128 }),
    Action: t.Literal('GetAccessKeyLastUsed'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetAccessKeyLastUsedHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAccessKeyLastUsedQuery: t.Object({
    Action: t.Literal('GetAccessKeyLastUsed'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetAccessKeyLastUsedHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetaccesskeylastusedModel = {
  [k in keyof typeof ActionGetaccesskeylastusedModel]: UnwrapSchema<
    (typeof ActionGetaccesskeylastusedModel)[k]
  >
}
