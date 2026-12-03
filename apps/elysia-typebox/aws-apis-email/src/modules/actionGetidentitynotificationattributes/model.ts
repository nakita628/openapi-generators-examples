import { t, type UnwrapSchema } from 'elysia'

export const ActionGetidentitynotificationattributesModel = {
  GET_GetIdentityNotificationAttributesQuery: t.Object({
    Identities: t.Array(t.String()),
    Action: t.Literal('GetIdentityNotificationAttributes'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetIdentityNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIdentityNotificationAttributesQuery: t.Object({
    Action: t.Literal('GetIdentityNotificationAttributes'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetIdentityNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetidentitynotificationattributesModel = {
  [k in keyof typeof ActionGetidentitynotificationattributesModel]: UnwrapSchema<
    (typeof ActionGetidentitynotificationattributesModel)[k]
  >
}
