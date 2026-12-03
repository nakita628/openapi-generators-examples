import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TargetTypeSchema, TargetAddressSchema } from '../components'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      Arn: Type.String({
        pattern:
          '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
        description:
          'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
      }),
      Target: Type.Object(
        {
          TargetType: Type.Optional(
            Type.Intersect([
              TargetTypeSchema,
              Type.Any({
                description:
                  '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
              }),
            ]),
          ),
          TargetAddress: Type.Optional(
            Type.Intersect([
              TargetAddressSchema,
              Type.Any({
                description:
                  'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
              }),
            ]),
          ),
        },
        {
          description:
            'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
        },
      ),
      ClientRequestToken: Type.Optional(
        Type.String({
          pattern: '^[\\w:/-]+$',
          minLength: 1,
          maxLength: 256,
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
