import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagValueSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ActionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  SsmContactsArnSchema,
  IntegrationSchema,
  ResourceNotFoundExceptionSchema,
  NotificationTargetItemSchema,
  UpdateResponsePlanOutputSchema,
} from '../components'

export const updateResponsePlanHandler = new Hono().post(
  '/updateResponsePlan',
  describeRoute({
    operationId: 'UpdateResponsePlan',
    description: 'Updates the specified response plan.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateResponsePlanOutputSchema) } },
      },
      '480': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'actions?': type(type(ActionSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('The actions that this response plan takes at the beginning of an incident.'),
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the response plan.'),
      'chatChannel?': type({
        'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
          type('unknown').describe(
            'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
          ),
        ),
        'empty?': type(EmptyChatChannelSchema).and(
          type('unknown').describe(
            'Used to remove the chat channel from an incident record or response plan.',
          ),
        ),
      }).describe('The Chatbot chat channel used for collaboration during an incident.'),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token ensuring that the operation is called only once with the specified details.',
        ),
      'displayName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          "The long format name of the response plan. The display name can't contain spaces.",
        ),
      'engagements?': type(type(SsmContactsArnSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        ),
      'incidentTemplateDedupeString?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
        ),
      'incidentTemplateImpact?': type('number.integer >= 1 & number.integer <= 5').describe(
        '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
      ),
      'incidentTemplateNotificationTargets?': type(type(NotificationTargetItemSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The Amazon SNS targets that are notified when updates are made to an incident.'),
      'incidentTemplateSummary?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
        .describe(
          "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
        ),
      'incidentTemplateTags?': type({ '[string]': TagValueSchema }).describe(
        'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
      ),
      'incidentTemplateTitle?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe("The short format name of the incident. The title can't contain spaces."),
      'integrations?': type(type(IntegrationSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('Information about third-party services integrated into the response plan.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
