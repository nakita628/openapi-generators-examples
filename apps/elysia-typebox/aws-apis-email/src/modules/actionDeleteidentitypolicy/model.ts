import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteidentitypolicyModel = {
  GET_DeleteIdentityPolicyQuery: t.Object({
    Identity: t.String(),
    PolicyName: t.String({ minLength: 1, maxLength: 64 }),
    Action: t.Literal('DeleteIdentityPolicy'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteIdentityPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteIdentityPolicyQuery: t.Object({
    Action: t.Literal('DeleteIdentityPolicy'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteIdentityPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteidentitypolicyModel = {
  [k in keyof typeof ActionDeleteidentitypolicyModel]: UnwrapSchema<
    (typeof ActionDeleteidentitypolicyModel)[k]
  >
}
