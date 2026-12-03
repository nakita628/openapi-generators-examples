import { t, type UnwrapSchema } from 'elysia'

export const ActionPutidentitypolicyModel = {
  GET_PutIdentityPolicyQuery: t.Object({
    Identity: t.String(),
    PolicyName: t.String({ minLength: 1, maxLength: 64 }),
    Policy: t.String({ minLength: 1 }),
    Action: t.Literal('PutIdentityPolicy'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_PutIdentityPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutIdentityPolicyQuery: t.Object({
    Action: t.Literal('PutIdentityPolicy'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_PutIdentityPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutidentitypolicyModel = {
  [k in keyof typeof ActionPutidentitypolicyModel]: UnwrapSchema<
    (typeof ActionPutidentitypolicyModel)[k]
  >
}
