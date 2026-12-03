import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api/v1/status/call', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/status/sku', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/verify/name',
    sValidator('query', type({ query: 'string', 'state?': 'string', 'city?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/phone',
    sValidator('query', type({ query: 'string', 'locking_period?': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/sku',
    sValidator('query', type({ query: 'string', 'locking_period?': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
