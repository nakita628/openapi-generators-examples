import { t, type UnwrapSchema } from 'elysia'

export const ActionPutnotificationconfigurationModel = {
  GET_PutNotificationConfigurationQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    TopicARN: t.String({ minLength: 1, maxLength: 255 }),
    NotificationTypes: t.Array(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('PutNotificationConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_PutNotificationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutNotificationConfigurationQuery: t.Object({
    Action: t.Literal('PutNotificationConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_PutNotificationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutnotificationconfigurationModel = {
  [k in keyof typeof ActionPutnotificationconfigurationModel]: UnwrapSchema<
    (typeof ActionPutnotificationconfigurationModel)[k]
  >
}
