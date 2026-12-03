import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateroledescriptionModel = {
  GET_UpdateRoleDescriptionQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Description: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*',
      maxLength: 1000,
    }),
    Action: t.Literal('UpdateRoleDescription'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateRoleDescriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateRoleDescriptionQuery: t.Object({
    Action: t.Literal('UpdateRoleDescription'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateRoleDescriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateroledescriptionModel = {
  [k in keyof typeof ActionUpdateroledescriptionModel]: UnwrapSchema<
    (typeof ActionUpdateroledescriptionModel)[k]
  >
}
