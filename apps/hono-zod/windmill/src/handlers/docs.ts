import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const docsHandler = new Hono()
  .get('/docs/search', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/docs/page',
    sValidator('query', z.object({ url: z.string(), section: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
