import { t, type UnwrapSchema } from 'elysia'
import { EventTypeIdSchema, TargetSchema } from '../../components/schemas'

export const UpdatenotificationruleModel = {
  UpdateNotificationRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNotificationRuleBody: t.Object({
    Arn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
      description: 'The Amazon Resource Name (ARN) of the notification rule.',
    }),
    Name: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9\\-_ ]+$',
        minLength: 1,
        maxLength: 64,
        description: 'The name of the notification rule.',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
        default: undefined,
      }),
    ),
    EventTypeIds: t.Optional(
      t.Array(EventTypeIdSchema, {
        description:
          'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
      }),
    ),
    Targets: t.Optional(
      t.Array(TargetSchema, {
        maxItems: 10,
        description:
          'The address and type of the targets to receive notifications from this notification rule.',
      }),
    ),
    DetailType: t.Optional(
      t.UnionEnum(['BASIC', 'FULL'], {
        description:
          'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        default: undefined,
      }),
    ),
  }),
} as const

export type UpdatenotificationruleModel = {
  [k in keyof typeof UpdatenotificationruleModel]: UnwrapSchema<
    (typeof UpdatenotificationruleModel)[k]
  >
}
