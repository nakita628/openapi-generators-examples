import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_slug',
    sValidator('param', v.object({ collection_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
