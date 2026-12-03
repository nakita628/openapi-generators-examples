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
  CreateResponsePlanOutputSchema,
  ActionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  SsmContactsArnSchema,
  DedupeStringSchema,
  ImpactSchema,
  TagMapSchema,
  NotificationTargetSetSchema,
  IncidentSummarySchema,
  IncidentTitleSchema,
  IntegrationSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const createResponsePlanHandler = new Hono().post(
  '/createResponsePlan',
  describeRoute({
    operationId: 'CreateResponsePlan',
    description:
      'Creates a response plan that automates the initial response to incidents. A response plan engages contacts, starts chat channel collaboration, and initiates runbooks at the beginning of an incident.',
    responses: {
      '201': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateResponsePlanOutputSchema) } },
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
        .describe('The actions that the response plan starts at the beginning of an incident.'),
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
        .describe('The long format of the response plan name. This field can contain spaces.'),
      'engagements?': type(type(SsmContactsArnSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        ),
      incidentTemplate: type({
        'dedupeString?': type(DedupeStringSchema).and(
          type('unknown').describe(
            'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
          ),
        ),
        'impact?': type(ImpactSchema).and(
          type('unknown').describe(
            'The impact of the incident on your customers and applications. ',
          ),
        ),
        'incidentTags?': type(TagMapSchema).and(
          type('unknown').describe(
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
          ),
        ),
        'notificationTargets?': type(NotificationTargetSetSchema).and(
          type('unknown').describe(
            'The Amazon SNS targets that are notified when updates are made to an incident.',
          ),
        ),
        'summary?': type(IncidentSummarySchema).and(
          type('unknown').describe(
            "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
          ),
        ),
        'title?': type(IncidentTitleSchema).and(
          type('unknown').describe('The title of the incident. '),
        ),
      }).describe(
        'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
      ),
      'integrations?': type(type(IntegrationSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('Information about third-party services integrated into the response plan.'),
      name: type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe("The short format name of the response plan. Can't include spaces."),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of tags that you are adding to the response plan.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
