import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userFavoriteItemsHandler = new Hono()
  .post(
    '/UserFavoriteItems/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserFavoriteItems/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
