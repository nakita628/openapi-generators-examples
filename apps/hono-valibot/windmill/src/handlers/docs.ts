import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const docsHandler = new Hono()
  .get('/docs/search', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/docs/page',
    sValidator('query', v.object({ url: v.string(), section: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
