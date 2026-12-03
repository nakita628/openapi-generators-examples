import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagKeySchema } from '../components'

export const tagsOperationUntagResourceHandler = new Hono().post(
  '/tags#operation=untag-resource',
  tbValidator('query', Type.Object({ operation: Type.Literal('untag-resource') })),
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
        pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
        minLength: 1,
        maxLength: 1024,
        description: 'The resource ARN.',
      }),
      TagKeys: Type.Array(TagKeySchema, {
        minItems: 1,
        maxItems: 50,
        description: 'The tag keys.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
