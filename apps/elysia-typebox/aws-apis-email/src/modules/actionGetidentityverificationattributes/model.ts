import { t, type UnwrapSchema } from 'elysia'

export const ActionGetidentityverificationattributesModel = {
  GET_GetIdentityVerificationAttributesQuery: t.Object({
    Identities: t.Array(t.String()),
    Action: t.Literal('GetIdentityVerificationAttributes'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetIdentityVerificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIdentityVerificationAttributesQuery: t.Object({
    Action: t.Literal('GetIdentityVerificationAttributes'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetIdentityVerificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetidentityverificationattributesModel = {
  [k in keyof typeof ActionGetidentityverificationattributesModel]: UnwrapSchema<
    (typeof ActionGetidentityverificationattributesModel)[k]
  >
}
