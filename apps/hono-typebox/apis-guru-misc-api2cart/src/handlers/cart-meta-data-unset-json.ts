import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartMetaDataUnsetJsonHandler = new Hono().delete(
  '/cart.meta_data.unset.json',
  tbValidator(
    'query',
    Type.Object({
      entity_id: Type.String(),
      entity: Type.Optional(Type.String({ default: 'product' })),
      store_id: Type.Optional(Type.String()),
      key: Type.String(),
      id: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
