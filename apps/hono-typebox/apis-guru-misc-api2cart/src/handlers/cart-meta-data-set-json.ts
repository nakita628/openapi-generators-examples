import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  tbValidator(
    'query',
    Type.Object({
      entity_id: Type.String(),
      entity: Type.Optional(Type.String({ default: 'product' })),
      store_id: Type.Optional(Type.String()),
      key: Type.String(),
      value: Type.String(),
      namespace: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
