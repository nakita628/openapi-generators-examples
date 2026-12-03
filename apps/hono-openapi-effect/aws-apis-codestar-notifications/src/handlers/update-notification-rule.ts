import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateNotificationRuleResultSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConfigurationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConfigurationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Arn: Schema.String.check(
          Schema.isPattern(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ).annotate({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
        Name: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9\-_ ]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The name of the notification rule.' }),
        ),
        Status: Schema.optionalKey(
          Schema.Literals(['ENABLED', 'DISABLED']).annotate({
            description:
              'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
          }),
        ),
        EventTypeIds: Schema.optionalKey(
          Schema.Array(EventTypeIdSchema).annotate({
            description:
              'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
          }),
        ),
        Targets: Schema.optionalKey(
          Schema.Array(TargetSchema)
            .check(Schema.isMaxLength(10))
            .annotate({
              description:
                'The address and type of the targets to receive notifications from this notification rule.',
            }),
        ),
        DetailType: Schema.optionalKey(
          Schema.Literals(['BASIC', 'FULL']).annotate({
            description:
              'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
