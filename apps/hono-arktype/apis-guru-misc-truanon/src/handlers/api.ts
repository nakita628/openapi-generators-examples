import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/get_profile',
    sValidator('query', type({ 'id?': 'string', 'service?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/request_token',
    sValidator('query', type({ 'id?': 'string', 'service?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
