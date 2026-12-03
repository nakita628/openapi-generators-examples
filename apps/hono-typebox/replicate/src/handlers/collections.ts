import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_slug',
    tbValidator('param', Type.Object({ collection_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
