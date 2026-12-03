import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viewsHandler = new Hono()
  .get(
    '/views/:view_id',
    tbValidator('param', Type.Object({ view_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:view_id',
    tbValidator('param', Type.Object({ view_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
