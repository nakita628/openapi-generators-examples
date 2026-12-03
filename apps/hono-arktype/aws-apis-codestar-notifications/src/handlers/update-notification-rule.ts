import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventTypeIdSchema, TargetSchema } from '../components'

export const updateNotificationRuleHandler = new Hono().post(
  '/updateNotificationRule',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule.'),
      'Name?': type('string')
        .and(/[A-Za-z0-9\-_ ]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the notification rule.'),
      'Status?': type("'ENABLED' | 'DISABLED'").describe(
        'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
      ),
      'EventTypeIds?': type(EventTypeIdSchema)
        .array()
        .describe(
          'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        ),
      'Targets?': type(type(TargetSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'The address and type of the targets to receive notifications from this notification rule.',
        ),
      'DetailType?': type("'BASIC' | 'FULL'").describe(
        'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
