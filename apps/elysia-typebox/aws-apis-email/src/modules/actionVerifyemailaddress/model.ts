import { t, type UnwrapSchema } from 'elysia'

export const ActionVerifyemailaddressModel = {
  GET_VerifyEmailAddressQuery: t.Object({
    EmailAddress: t.String(),
    Action: t.Literal('VerifyEmailAddress'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_VerifyEmailAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_VerifyEmailAddressQuery: t.Object({
    Action: t.Literal('VerifyEmailAddress'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_VerifyEmailAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionVerifyemailaddressModel = {
  [k in keyof typeof ActionVerifyemailaddressModel]: UnwrapSchema<
    (typeof ActionVerifyemailaddressModel)[k]
  >
}
