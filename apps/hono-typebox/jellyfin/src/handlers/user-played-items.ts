import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userPlayedItemsHandler = new Hono()
  .post(
    '/UserPlayedItems/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        datePlayed: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserPlayedItems/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
