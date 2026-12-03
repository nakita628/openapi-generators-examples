import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateservicelinkedroleModel = {
  GET_CreateServiceLinkedRoleQuery: t.Object({
    AWSServiceName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Description: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*',
        maxLength: 1000,
      }),
    ),
    CustomSuffix: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })),
    Action: t.Literal('CreateServiceLinkedRole'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateServiceLinkedRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateServiceLinkedRoleQuery: t.Object({
    Action: t.Literal('CreateServiceLinkedRole'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateServiceLinkedRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateservicelinkedroleModel = {
  [k in keyof typeof ActionCreateservicelinkedroleModel]: UnwrapSchema<
    (typeof ActionCreateservicelinkedroleModel)[k]
  >
}
