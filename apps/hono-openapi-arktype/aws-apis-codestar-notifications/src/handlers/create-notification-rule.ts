import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateNotificationRuleResultSchema,
  EventTypeIdSchema,
  TargetSchema,
  TagValueSchema,
  ResourceAlreadyExistsExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  ConfigurationExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AccessDeniedExceptionSchema,
} from '../components'

export const createNotificationRuleHandler = new Hono().post(
  '/createNotificationRule',
  describeRoute({
    operationId: 'CreateNotificationRule',
    description:
      'Creates a notification rule for a resource. The rule specifies the events you want notifications about and the targets (such as Chatbot topics or Chatbot clients configured for Slack) where you want to receive them.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateNotificationRuleResultSchema) } },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'ConfigurationException',
        content: { 'application/json': { schema: resolver(ConfigurationExceptionSchema) } },
      },
      '484': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    type({
      Name: type('string')
        .and(/[A-Za-z0-9\-_ ]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The name for the notification rule. Notification rule names must be unique in your Amazon Web Services account.',
        ),
      EventTypeIds: type(EventTypeIdSchema)
        .array()
        .describe(
          'A list of event types associated with this notification rule. For a list of allowed events, see <a>EventTypeSummary</a>.',
        ),
      Resource: type('string')
        .and(/^arn:aws[^:\s]*:[^:\s]*:[^:\s]*:[0-9]{12}:[^\s]+$/)
        .describe(
          'The Amazon Resource Name (ARN) of the resource to associate with the notification rule. Supported resources include pipelines in CodePipeline, repositories in CodeCommit, and build projects in CodeBuild.',
        ),
      Targets: type(type(TargetSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'A list of Amazon Resource Names (ARNs) of Amazon Simple Notification Service topics and Chatbot clients to associate with the notification rule.',
        ),
      DetailType: type("'BASIC' | 'FULL'").describe(
        'The level of detail to include in the notifications for this resource. <code>BASIC</code> will include only the contents of the event as it would appear in Amazon CloudWatch. <code>FULL</code> will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
      ),
      'ClientRequestToken?': type('string')
        .and(/^[\w:\/-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request with the same parameters is received and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The Amazon Web Services SDKs prepopulate client request tokens. If you are using an Amazon Web Services SDK, an idempotency token is created for you.</p> </note>',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of tags to apply to this notification rule. Key names cannot start with "<code>aws</code>". ',
      ),
      'Status?': type("'ENABLED' | 'DISABLED'").describe(
        "The status of the notification rule. The default value is <code>ENABLED</code>. If the status is set to <code>DISABLED</code>, notifications aren't sent for the notification rule.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
