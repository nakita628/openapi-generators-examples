import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribenotificationconfigurationsModel = {
  GET_DescribeNotificationConfigurationsQuery: t.Object({
    AutoScalingGroupNames: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    NextToken: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeNotificationConfigurations'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeNotificationConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeNotificationConfigurationsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeNotificationConfigurations'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeNotificationConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribenotificationconfigurationsModel = {
  [k in keyof typeof ActionDescribenotificationconfigurationsModel]: UnwrapSchema<
    (typeof ActionDescribenotificationconfigurationsModel)[k]
  >
}
