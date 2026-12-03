import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_slug',
    sValidator('param', type({ collection_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
