import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteaccesskeyModel = {
  GET_DeleteAccessKeyQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    AccessKeyId: t.String({ pattern: '[\\w]+', minLength: 16, maxLength: 128 }),
    Action: t.Literal('DeleteAccessKey'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteAccessKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteAccessKeyQuery: t.Object({
    Action: t.Literal('DeleteAccessKey'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteAccessKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteaccesskeyModel = {
  [k in keyof typeof ActionDeleteaccesskeyModel]: UnwrapSchema<
    (typeof ActionDeleteaccesskeyModel)[k]
  >
}
