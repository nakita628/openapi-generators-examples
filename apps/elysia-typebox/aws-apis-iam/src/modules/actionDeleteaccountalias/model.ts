import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteaccountaliasModel = {
  GET_DeleteAccountAliasQuery: t.Object({
    AccountAlias: t.String({
      pattern: '^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$',
      minLength: 3,
      maxLength: 63,
    }),
    Action: t.Literal('DeleteAccountAlias'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteAccountAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteAccountAliasQuery: t.Object({
    Action: t.Literal('DeleteAccountAlias'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteAccountAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteaccountaliasModel = {
  [k in keyof typeof ActionDeleteaccountaliasModel]: UnwrapSchema<
    (typeof ActionDeleteaccountaliasModel)[k]
  >
}
