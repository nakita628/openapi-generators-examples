import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'json',
    z.object({
      actions: z
        .array(ActionSchema)
        .min(0)
        .max(1)
        .meta({
          description: 'The actions that the response plan starts at the beginning of an incident.',
        })
        .exactOptional(),
      chatChannel: z
        .object({
          chatbotSns: z
            .intersection(
              ChatbotSnsConfigurationSetSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                }),
            )
            .exactOptional(),
          empty: z
            .intersection(
              EmptyChatChannelSchema,
              z
                .any()
                .meta({
                  description:
                    'Used to remove the chat channel from an incident record or response plan.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The Chatbot chat channel used for collaboration during an incident.',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        })
        .exactOptional(),
      displayName: z
        .string()
        .min(0)
        .max(200)
        .meta({
          description: 'The long format of the response plan name. This field can contain spaces.',
        })
        .exactOptional(),
      engagements: z
        .array(SsmContactsArnSchema)
        .min(0)
        .max(5)
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        })
        .exactOptional(),
      incidentTemplate: z
        .object({
          dedupeString: z
            .intersection(
              DedupeStringSchema,
              z
                .any()
                .meta({
                  description:
                    'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
                }),
            )
            .exactOptional(),
          impact: z
            .intersection(
              ImpactSchema,
              z
                .any()
                .meta({
                  description: 'The impact of the incident on your customers and applications. ',
                }),
            )
            .exactOptional(),
          incidentTags: z
            .intersection(
              TagMapSchema,
              z
                .any()
                .meta({
                  description:
                    'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
                }),
            )
            .exactOptional(),
          notificationTargets: z
            .intersection(
              NotificationTargetSetSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon SNS targets that are notified when updates are made to an incident.',
                }),
            )
            .exactOptional(),
          summary: z
            .intersection(
              IncidentSummarySchema,
              z
                .any()
                .meta({
                  description:
                    "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
                }),
            )
            .exactOptional(),
          title: z
            .intersection(
              IncidentTitleSchema,
              z.any().meta({ description: 'The title of the incident. ' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
        }),
      integrations: z
        .array(IntegrationSchema)
        .min(0)
        .max(1)
        .meta({
          description: 'Information about third-party services integrated into the response plan.',
        })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[a-zA-Z0-9-_]*$/)
        .min(1)
        .max(200)
        .meta({ description: "The short format name of the response plan. Can't include spaces." }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'A list of tags that you are adding to the response plan.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
