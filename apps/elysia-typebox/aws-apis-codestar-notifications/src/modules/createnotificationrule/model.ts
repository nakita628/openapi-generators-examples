import { t, type UnwrapSchema } from 'elysia'
import { EventTypeIdSchema, TagValueSchema, TargetSchema } from '../../components/schemas'

export const CreatenotificationruleModel = {
  CreateNotificationRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNotificationRuleBody: t.Object({
    Name: t.String({
      pattern: '[A-Za-z0-9\\-_ ]+$',
      minLength: 1,
      maxLength: 64,
      description:
        'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
    }),
    EventTypeIds: t.Array(EventTypeIdSchema, {
      description:
        'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
    }),
    Resource: t.String({
      pattern: '^arn:aws[^:\\s]*:[^:\\s]*:[^:\\s]*:[0-9]{12}:[^\\s]+$',
      description:
        'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
    }),
    Targets: t.Array(TargetSchema, {
      maxItems: 10,
      description:
        'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
    }),
    DetailType: t.UnionEnum(['BASIC', 'FULL'], {
      description:
        'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      default: undefined,
    }),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[\\w:/-]+$',
        minLength: 1,
        maxLength: 256,
        description:
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description:
          'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
        default: undefined,
      }),
    ),
  }),
} as const

export type CreatenotificationruleModel = {
  [k in keyof typeof CreatenotificationruleModel]: UnwrapSchema<
    (typeof CreatenotificationruleModel)[k]
  >
}
