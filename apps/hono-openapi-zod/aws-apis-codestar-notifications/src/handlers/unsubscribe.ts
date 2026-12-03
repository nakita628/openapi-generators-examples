import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ValidationExceptionSchema, UnsubscribeResultSchema } from '../components'

export const unsubscribeHandler = new Hono().post(
  '/unsubscribe',
  describeRoute({
    operationId: 'Unsubscribe',
    description:
      'Removes an association between a notification rule and an Chatbot topic so that subscribers to that topic stop receiving notifications when the events described in the rule are triggered.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UnsubscribeResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
        .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      TargetAddress: z
        .string()
        .min(1)
        .max(320)
        .meta({
          description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
