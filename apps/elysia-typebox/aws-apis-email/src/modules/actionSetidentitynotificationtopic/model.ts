import { t, type UnwrapSchema } from 'elysia'

export const ActionSetidentitynotificationtopicModel = {
  GET_SetIdentityNotificationTopicQuery: t.Object({
    Identity: t.String(),
    NotificationType: t.UnionEnum(['Bounce', 'Complaint', 'Delivery'], { default: undefined }),
    SnsTopic: t.Optional(t.String()),
    Action: t.Literal('SetIdentityNotificationTopic'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SetIdentityNotificationTopicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetIdentityNotificationTopicQuery: t.Object({
    Action: t.Literal('SetIdentityNotificationTopic'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SetIdentityNotificationTopicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetidentitynotificationtopicModel = {
  [k in keyof typeof ActionSetidentitynotificationtopicModel]: UnwrapSchema<
    (typeof ActionSetidentitynotificationtopicModel)[k]
  >
}
