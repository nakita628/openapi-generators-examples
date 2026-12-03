import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagKeySchema } from '../components'

export const untagResourceHandler = new Hono().post(
  '/UntagResource',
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
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
      }),
      TagKeys: Type.Array(TagKeySchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
