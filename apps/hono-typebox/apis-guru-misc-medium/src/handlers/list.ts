import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listHandler = new Hono()
  .get(
    '/list/:list_id',
    tbValidator('param', Type.Object({ list_id: Type.String({ examples: ['38f9e0f9bea6'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/articles',
    tbValidator('param', Type.Object({ list_id: Type.String({ examples: ['38f9e0f9bea6'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/responses',
    tbValidator('param', Type.Object({ list_id: Type.String({ examples: ['38f9e0f9bea6'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
