import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteTargetHandler = new Hono().post(
  '/deleteTarget',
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
      TargetAddress: Type.String({
        minLength: 1,
        maxLength: 320,
        description:
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
      }),
      ForceUnsubscribeAll: Type.Optional(
        Type.Boolean({
          description:
            'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
