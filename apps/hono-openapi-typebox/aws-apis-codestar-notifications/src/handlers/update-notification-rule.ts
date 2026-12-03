import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EventTypeIdSchema,
  TargetSchema,
  ValidationExceptionSchema,
  ConfigurationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateNotificationRuleResultSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(UpdateNotificationRuleResultSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConfigurationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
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
  ),
  validator(
    'json',
    toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
