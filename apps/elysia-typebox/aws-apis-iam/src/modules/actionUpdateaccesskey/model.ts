import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateaccesskeyModel = {
  GET_UpdateAccessKeyQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    AccessKeyId: t.String({ pattern: '[\\w]+', minLength: 16, maxLength: 128 }),
    Status: t.UnionEnum(['Active', 'Inactive'], { default: undefined }),
    Action: t.Literal('UpdateAccessKey'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateAccessKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateAccessKeyQuery: t.Object({
    Action: t.Literal('UpdateAccessKey'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateAccessKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateaccesskeyModel = {
  [k in keyof typeof ActionUpdateaccesskeyModel]: UnwrapSchema<
    (typeof ActionUpdateaccesskeyModel)[k]
  >
}
