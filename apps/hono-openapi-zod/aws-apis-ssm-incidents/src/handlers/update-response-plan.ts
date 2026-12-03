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
          description: 'The actions that this response plan takes at the beginning of an incident.',
        })
        .exactOptional(),
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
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
          description:
            "The long format name of the response plan. The display name can't contain spaces.",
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
      incidentTemplateDedupeString: z
        .string()
        .min(0)
        .max(1000)
        .meta({
          description:
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
        })
        .exactOptional(),
      incidentTemplateImpact: z
        .int()
        .min(1)
        .max(5)
        .meta({
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
        })
        .exactOptional(),
      incidentTemplateNotificationTargets: z
        .array(NotificationTargetItemSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            'The Amazon SNS targets that are notified when updates are made to an incident.',
        })
        .exactOptional(),
      incidentTemplateSummary: z
        .string()
        .min(0)
        .max(8000)
        .meta({
          description:
            "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
        })
        .exactOptional(),
      incidentTemplateTags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
        })
        .exactOptional(),
      incidentTemplateTitle: z
        .string()
        .min(0)
        .max(200)
        .meta({
          description: "The short format name of the incident. The title can't contain spaces.",
        })
        .exactOptional(),
      integrations: z
        .array(IntegrationSchema)
        .min(0)
        .max(1)
        .meta({
          description: 'Information about third-party services integrated into the response plan.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
