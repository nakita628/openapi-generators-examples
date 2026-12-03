import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api/v1/status/call', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/status/sku', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/verify/name',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        state: z.string().exactOptional(),
        city: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/phone',
    sValidator(
      'query',
      z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/sku',
    sValidator(
      'query',
      z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
