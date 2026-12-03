import { t, type UnwrapSchema } from 'elysia'

export const DescribenotificationruleModel = {
  DescribeNotificationRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeNotificationRuleBody: t.Object({
    Arn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
      description: 'The Amazon Resource Name (ARN) of the notification rule.',
    }),
  }),
} as const

export type DescribenotificationruleModel = {
  [k in keyof typeof DescribenotificationruleModel]: UnwrapSchema<
    (typeof DescribenotificationruleModel)[k]
  >
}
