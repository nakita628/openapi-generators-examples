import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/scans',
    sValidator('query', type({ 'name?': 'string', 'per_page?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/scans/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/scans/:id/files/:file_id',
    sValidator('param', type({ id: 'string', file_id: 'string' })),
    sValidator('query', type({ 'per_page?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
