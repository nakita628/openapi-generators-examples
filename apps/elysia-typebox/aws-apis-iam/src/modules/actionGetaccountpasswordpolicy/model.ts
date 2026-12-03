import { t, type UnwrapSchema } from 'elysia'

export const ActionGetaccountpasswordpolicyModel = {
  GET_GetAccountPasswordPolicyQuery: t.Object({
    Action: t.Literal('GetAccountPasswordPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetAccountPasswordPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAccountPasswordPolicyQuery: t.Object({
    Action: t.Literal('GetAccountPasswordPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetAccountPasswordPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetaccountpasswordpolicyModel = {
  [k in keyof typeof ActionGetaccountpasswordpolicyModel]: UnwrapSchema<
    (typeof ActionGetaccountpasswordpolicyModel)[k]
  >
}
