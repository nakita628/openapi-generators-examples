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
      ResourceARN: Type.String({
        minLength: 1,
        maxLength: 1011,
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
      TagKeys: Type.Array(TagKeySchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
