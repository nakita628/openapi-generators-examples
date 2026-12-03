import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TargetTypeSchema, TargetAddressSchema } from '../components'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  sValidator(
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
  sValidator(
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
