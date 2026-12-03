import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
