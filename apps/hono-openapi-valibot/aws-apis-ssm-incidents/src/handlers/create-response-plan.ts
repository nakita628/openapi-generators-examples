import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      actions: v.optional(
        v.pipe(
          v.pipe(v.array(ActionSchema), v.minLength(0), v.maxLength(1)),
          v.description(
            'The actions that the response plan starts at the beginning of an incident.',
          ),
        ),
      ),
      chatChannel: v.optional(
        v.pipe(
          v.partial(
            v.object({
              chatbotSns: v.intersect([
                ChatbotSnsConfigurationSetSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                  ),
                ),
              ]),
              empty: v.intersect([
                EmptyChatChannelSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Used to remove the chat channel from an incident record or response plan.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The Chatbot chat channel used for collaboration during an incident.'),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            'The long format of the response plan name. This field can contain spaces.',
          ),
        ),
      ),
      engagements: v.optional(
        v.pipe(
          v.pipe(v.array(SsmContactsArnSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          ),
        ),
      ),
      incidentTemplate: v.pipe(
        v.partial(
          v.object({
            dedupeString: v.intersect([
              DedupeStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
                ),
              ),
            ]),
            impact: v.intersect([
              ImpactSchema,
              v.pipe(
                v.any(),
                v.description('The impact of the incident on your customers and applications. '),
              ),
            ]),
            incidentTags: v.intersect([
              TagMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
                ),
              ),
            ]),
            notificationTargets: v.intersect([
              NotificationTargetSetSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon SNS targets that are notified when updates are made to an incident.',
                ),
              ),
            ]),
            summary: v.intersect([
              IncidentSummarySchema,
              v.pipe(
                v.any(),
                v.description(
                  "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
                ),
              ),
            ]),
            title: v.intersect([
              IncidentTitleSchema,
              v.pipe(v.any(), v.description('The title of the incident. ')),
            ]),
          }),
        ),
        v.description(
          'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
        ),
      ),
      integrations: v.optional(
        v.pipe(
          v.pipe(v.array(IntegrationSchema), v.minLength(0), v.maxLength(1)),
          v.description(
            'Information about third-party services integrated into the response plan.',
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description("The short format name of the response plan. Can't include spaces."),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('A list of tags that you are adding to the response plan.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
