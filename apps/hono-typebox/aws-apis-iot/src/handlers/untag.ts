import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagKeySchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag',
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
      resourceArn: Type.String({ description: 'The ARN of the resource.' }),
      tagKeys: Type.Array(TagKeySchema, {
        description: 'A list of the keys of the tags to be removed from the resource.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
