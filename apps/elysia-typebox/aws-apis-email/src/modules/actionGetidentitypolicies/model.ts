import { t, type UnwrapSchema } from 'elysia'

export const ActionGetidentitypoliciesModel = {
  GET_GetIdentityPoliciesQuery: t.Object({
    Identity: t.String(),
    PolicyNames: t.Array(t.String({ minLength: 1, maxLength: 64 })),
    Action: t.Literal('GetIdentityPolicies'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetIdentityPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIdentityPoliciesQuery: t.Object({
    Action: t.Literal('GetIdentityPolicies'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetIdentityPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetidentitypoliciesModel = {
  [k in keyof typeof ActionGetidentitypoliciesModel]: UnwrapSchema<
    (typeof ActionGetidentitypoliciesModel)[k]
  >
}
