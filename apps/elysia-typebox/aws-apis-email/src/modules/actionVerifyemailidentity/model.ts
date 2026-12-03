import { t, type UnwrapSchema } from 'elysia'

export const ActionVerifyemailidentityModel = {
  GET_VerifyEmailIdentityQuery: t.Object({
    EmailAddress: t.String(),
    Action: t.Literal('VerifyEmailIdentity'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_VerifyEmailIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_VerifyEmailIdentityQuery: t.Object({
    Action: t.Literal('VerifyEmailIdentity'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_VerifyEmailIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionVerifyemailidentityModel = {
  [k in keyof typeof ActionVerifyemailidentityModel]: UnwrapSchema<
    (typeof ActionVerifyemailidentityModel)[k]
  >
}
