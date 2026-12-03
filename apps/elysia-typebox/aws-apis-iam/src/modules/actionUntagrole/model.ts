import { t, type UnwrapSchema } from 'elysia'

export const ActionUntagroleModel = {
  GET_UntagRoleQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    TagKeys: t.Array(
      t.String({ pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+', minLength: 1, maxLength: 128 }),
      { maxItems: 50 },
    ),
    Action: t.Literal('UntagRole'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UntagRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UntagRoleQuery: t.Object({
    Action: t.Literal('UntagRole'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UntagRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUntagroleModel = {
  [k in keyof typeof ActionUntagroleModel]: UnwrapSchema<(typeof ActionUntagroleModel)[k]>
}
