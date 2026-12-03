import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteaccountpasswordpolicyModel = {
  GET_DeleteAccountPasswordPolicyQuery: t.Object({
    Action: t.Literal('DeleteAccountPasswordPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteAccountPasswordPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteAccountPasswordPolicyQuery: t.Object({
    Action: t.Literal('DeleteAccountPasswordPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteAccountPasswordPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteaccountpasswordpolicyModel = {
  [k in keyof typeof ActionDeleteaccountpasswordpolicyModel]: UnwrapSchema<
    (typeof ActionDeleteaccountpasswordpolicyModel)[k]
  >
}
