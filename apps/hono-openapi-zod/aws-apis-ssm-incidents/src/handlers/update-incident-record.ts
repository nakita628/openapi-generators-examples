import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  ResourceNotFoundExceptionSchema,
  UpdateIncidentRecordOutputSchema,
  NotificationTargetItemSchema,
} from '../components'

export const updateIncidentRecordHandler = new Hono().post(
  '/updateIncidentRecord',
  describeRoute({
    operationId: 'UpdateIncidentRecord',
    description:
      'Update the details of an incident record. You can use this operation to update an incident record from the defined chat channel. For more information about using actions in chat channels, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/chat.html#chat-interact">Interacting through chat</a>.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateIncidentRecordOutputSchema) } },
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
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description: 'The Amazon Resource Name (ARN) of the incident record you are updating.',
        }),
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
            'A token that ensures that a client calls the operation only once with the specified details.',
        })
        .exactOptional(),
      impact: z
        .int()
        .min(1)
        .max(5)
        .meta({
          description:
            '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        })
        .exactOptional(),
      notificationTargets: z
        .array(NotificationTargetItemSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
        })
        .exactOptional(),
      status: z
        .enum(['OPEN', 'RESOLVED'])
        .meta({
          description:
            'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
        })
        .exactOptional(),
      summary: z
        .string()
        .min(0)
        .max(8000)
        .meta({ description: 'A longer description of what occurred during the incident.' })
        .exactOptional(),
      title: z
        .string()
        .min(0)
        .max(200)
        .meta({ description: 'A brief description of the incident.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
