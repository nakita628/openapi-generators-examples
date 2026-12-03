import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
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
      ResourceArn: Type.String({
        pattern:
          '^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*$',
        minLength: 1,
        maxLength: 255,
        description:
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
      }),
      Policy: Type.String({
        pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$',
        minLength: 1,
        maxLength: 10240,
        description: 'The policy document to set; formatted in JSON.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
