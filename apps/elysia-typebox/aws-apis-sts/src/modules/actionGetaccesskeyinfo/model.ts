import { t, type UnwrapSchema } from 'elysia'

export const ActionGetaccesskeyinfoModel = {
  GET_GetAccessKeyInfoQuery: t.Object({
    AccessKeyId: t.String({ pattern: '[\\w]*', minLength: 16, maxLength: 128 }),
    Action: t.Literal('GetAccessKeyInfo'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_GetAccessKeyInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAccessKeyInfoQuery: t.Object({
    Action: t.Literal('GetAccessKeyInfo'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_GetAccessKeyInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetaccesskeyinfoModel = {
  [k in keyof typeof ActionGetaccesskeyinfoModel]: UnwrapSchema<
    (typeof ActionGetaccesskeyinfoModel)[k]
  >
}
