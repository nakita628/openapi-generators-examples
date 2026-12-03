import { t, type UnwrapSchema } from 'elysia'

export const ActionSetidentityheadersinnotificationsenabledModel = {
  GET_SetIdentityHeadersInNotificationsEnabledQuery: t.Object({
    Identity: t.String(),
    NotificationType: t.UnionEnum(['Bounce', 'Complaint', 'Delivery'], { default: undefined }),
    Enabled: t.Boolean(),
    Action: t.Literal('SetIdentityHeadersInNotificationsEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SetIdentityHeadersInNotificationsEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetIdentityHeadersInNotificationsEnabledQuery: t.Object({
    Action: t.Literal('SetIdentityHeadersInNotificationsEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SetIdentityHeadersInNotificationsEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetidentityheadersinnotificationsenabledModel = {
  [k in keyof typeof ActionSetidentityheadersinnotificationsenabledModel]: UnwrapSchema<
    (typeof ActionSetidentityheadersinnotificationsenabledModel)[k]
  >
}
