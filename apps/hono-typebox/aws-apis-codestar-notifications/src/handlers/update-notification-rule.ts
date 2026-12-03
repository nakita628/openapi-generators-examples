import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EventTypeIdSchema, TargetSchema } from '../components'

export const updateNotificationRuleHandler = new Hono().post(
  '/updateNotificationRule',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      Arn: Type.String({
        pattern:
          '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
        description: 'The Amazon Resource Name (ARN) of the notification rule.',
      }),
      Name: Type.Optional(
        Type.String({
          pattern: '[A-Za-z0-9\\-_ ]+$',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the notification rule.',
        }),
      ),
      Status: Type.Optional(
        Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
          description:
            'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
        }),
      ),
      EventTypeIds: Type.Optional(
        Type.Array(EventTypeIdSchema, {
          description:
            'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        }),
      ),
      Targets: Type.Optional(
        Type.Array(TargetSchema, {
          maxItems: 10,
          description:
            'The address and type of the targets to receive notifications from this notification rule.',
        }),
      ),
      DetailType: Type.Optional(
        Type.Union([Type.Literal('BASIC'), Type.Literal('FULL')], {
          description:
            'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
