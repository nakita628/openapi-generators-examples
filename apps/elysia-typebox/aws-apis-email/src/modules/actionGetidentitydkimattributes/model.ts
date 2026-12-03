import { t, type UnwrapSchema } from 'elysia'

export const ActionGetidentitydkimattributesModel = {
  GET_GetIdentityDkimAttributesQuery: t.Object({
    Identities: t.Array(t.String()),
    Action: t.Literal('GetIdentityDkimAttributes'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetIdentityDkimAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIdentityDkimAttributesQuery: t.Object({
    Action: t.Literal('GetIdentityDkimAttributes'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetIdentityDkimAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetidentitydkimattributesModel = {
  [k in keyof typeof ActionGetidentitydkimattributesModel]: UnwrapSchema<
    (typeof ActionGetidentitydkimattributesModel)[k]
  >
}
