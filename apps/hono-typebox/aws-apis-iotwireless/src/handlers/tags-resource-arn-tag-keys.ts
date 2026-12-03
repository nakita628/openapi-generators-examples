import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagKeySchema } from '../components'

export const tagsResourceArnTagKeysHandler = new Hono().delete(
  '/tags#resourceArn&tagKeys',
  tbValidator(
    'query',
    Type.Object({
      resourceArn: Type.String({ minLength: 1, maxLength: 1011 }),
      tagKeys: Type.Array(TagKeySchema, { minItems: 0, maxItems: 200 }),
    }),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
