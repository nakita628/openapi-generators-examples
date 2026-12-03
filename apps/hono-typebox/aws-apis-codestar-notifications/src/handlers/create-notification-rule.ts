import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EventTypeIdSchema, TargetSchema, TagValueSchema } from '../components'

export const createNotificationRuleHandler = new Hono().post(
  '/createNotificationRule',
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
      Name: Type.String({
        pattern: '[A-Za-z0-9\\-_ ]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
      }),
      EventTypeIds: Type.Array(EventTypeIdSchema, {
        description:
          'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
      }),
      Resource: Type.String({
        pattern: '^arn:aws[^:\\s]*:[^:\\s]*:[^:\\s]*:[0-9]{12}:[^\\s]+$',
        description:
          'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
      }),
      Targets: Type.Array(TargetSchema, {
        maxItems: 10,
        description:
          'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
      }),
      DetailType: Type.Union([Type.Literal('BASIC'), Type.Literal('FULL')], {
        description:
          'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      }),
      ClientRequestToken: Type.Optional(
        Type.String({
          pattern: '^[\\w:/-]+$',
          minLength: 1,
          maxLength: 256,
          description:
            '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
        }),
      ),
      Tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          description:
            'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
        }),
      ),
      Status: Type.Optional(
        Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
          description:
            "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
