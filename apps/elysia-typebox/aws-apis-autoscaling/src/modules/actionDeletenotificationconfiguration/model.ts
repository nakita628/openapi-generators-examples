import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenotificationconfigurationModel = {
  GET_DeleteNotificationConfigurationQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    TopicARN: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('DeleteNotificationConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DeleteNotificationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNotificationConfigurationQuery: t.Object({
    Action: t.Literal('DeleteNotificationConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DeleteNotificationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenotificationconfigurationModel = {
  [k in keyof typeof ActionDeletenotificationconfigurationModel]: UnwrapSchema<
    (typeof ActionDeletenotificationconfigurationModel)[k]
  >
}
