import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ItemSchema } from '../components'

export const itemsHandler = new Hono().post(
  '/items',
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
      datasetArn: Type.String({
        pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
        maxLength: 256,
        description:
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
      }),
      items: Type.Array(ItemSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'A list of item data.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
