import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventTypeIdSchema, TargetSchema } from '../components'

export const updateNotificationRuleHandler = new Hono().post(
  '/updateNotificationRule',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      Name: z
        .string()
        .regex(/[A-Za-z0-9\-_ ]+$/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the notification rule.' })
        .exactOptional(),
      Status: z
        .enum(['ENABLED', 'DISABLED'])
        .meta({
          description:
            'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
        })
        .exactOptional(),
      EventTypeIds: z
        .array(EventTypeIdSchema)
        .meta({
          description:
            'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
        })
        .exactOptional(),
      Targets: z
        .array(TargetSchema)
        .max(10)
        .meta({
          description:
            'The address and type of the targets to receive notifications from this notification rule.',
        })
        .exactOptional(),
      DetailType: z
        .enum(['BASIC', 'FULL'])
        .meta({
          description:
            'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
