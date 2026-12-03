import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_slug',
    sValidator('param', z.object({ collection_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
