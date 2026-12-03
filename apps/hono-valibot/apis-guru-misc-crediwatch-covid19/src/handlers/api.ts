import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get('/api/v1/status/call', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/status/sku', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/verify/name',
    sValidator(
      'query',
      v.object({ query: v.string(), state: v.optional(v.string()), city: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/phone',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        locking_period: v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/sku',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        locking_period: v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
