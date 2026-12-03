import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteverifiedemailaddressModel = {
  GET_DeleteVerifiedEmailAddressQuery: t.Object({
    EmailAddress: t.String(),
    Action: t.Literal('DeleteVerifiedEmailAddress'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteVerifiedEmailAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVerifiedEmailAddressQuery: t.Object({
    Action: t.Literal('DeleteVerifiedEmailAddress'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteVerifiedEmailAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteverifiedemailaddressModel = {
  [k in keyof typeof ActionDeleteverifiedemailaddressModel]: UnwrapSchema<
    (typeof ActionDeleteverifiedemailaddressModel)[k]
  >
}
