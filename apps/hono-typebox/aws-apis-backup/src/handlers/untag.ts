import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag/:resourceArn',
  tbValidator('param', Type.Object({ resourceArn: Type.String() })),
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
      TagKeyList: Type.Array(StringSchema, {
        description: 'A list of keys to identify which key-value tags to remove from a resource.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
