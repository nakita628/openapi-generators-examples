import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const unsubscribeHandler = new Hono().post(
  '/unsubscribe',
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
        description: 'The Amazon Resource Name (ARN) of the notification rule.',
      }),
      TargetAddress: Type.String({
        minLength: 1,
        maxLength: 320,
        description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
