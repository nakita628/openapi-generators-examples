import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ConfigurationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SubscribeResultSchema,
  TargetTypeSchema,
  TargetAddressSchema,
} from '../components'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  describeRoute({
    operationId: 'Subscribe',
    description:
      'Creates an association between a notification rule and an Chatbot topic or Chatbot client so that the associated target can receive notifications when the events described in the rule are triggered.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SubscribeResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConfigurationException',
        content: { 'application/json': { schema: resolver(ConfigurationExceptionSchema) } },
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
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
        }),
      Target: z
        .object({
          TargetType: z
            .intersection(
              TargetTypeSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
                }),
            )
            .exactOptional(),
          TargetAddress: z
            .intersection(
              TargetAddressSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
        }),
      ClientRequestToken: z
        .string()
        .regex(/^[\w:\/-]+$/)
        .min(1)
        .max(256)
        .meta({
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
