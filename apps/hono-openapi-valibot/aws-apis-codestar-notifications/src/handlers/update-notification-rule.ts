import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EventTypeIdSchema,
  TargetSchema,
  ValidationExceptionSchema,
  ConfigurationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateNotificationRuleResultSchema,
} from '../components'

export const updateNotificationRuleHandler = new Hono().post(
  '/updateNotificationRule',
  describeRoute({
    operationId: 'UpdateNotificationRule',
    description:
      '<p>Updates a notification rule for a resource. You can change the events that trigger the notification rule, the status of the rule, and the targets that receive the notifications.</p> <note> <p>To add or remove tags for a notification rule, you must use <a>TagResource</a> and <a>UntagResource</a>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateNotificationRuleResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConfigurationException',
        content: { 'application/json': { schema: resolver(ConfigurationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      Arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ),
        v.description('The Amazon Resource Name (ARN) of the notification rule.'),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9\-_ ]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the notification rule.'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description(
            'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
          ),
        ),
      ),
      EventTypeIds: v.optional(
        v.pipe(
          v.array(EventTypeIdSchema),
          v.description(
            'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
          ),
        ),
      ),
      Targets: v.optional(
        v.pipe(
          v.pipe(v.array(TargetSchema), v.maxLength(10)),
          v.description(
            'The address and type of the targets to receive notifications from this notification rule.',
          ),
        ),
      ),
      DetailType: v.optional(
        v.pipe(
          v.picklist(['BASIC', 'FULL']),
          v.description(
            'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
