import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateaccountaliasModel = {
  GET_CreateAccountAliasQuery: t.Object({
    AccountAlias: t.String({
      pattern: '^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$',
      minLength: 3,
      maxLength: 63,
    }),
    Action: t.Literal('CreateAccountAlias'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateAccountAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateAccountAliasQuery: t.Object({
    Action: t.Literal('CreateAccountAlias'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateAccountAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateaccountaliasModel = {
  [k in keyof typeof ActionCreateaccountaliasModel]: UnwrapSchema<
    (typeof ActionCreateaccountaliasModel)[k]
  >
}
