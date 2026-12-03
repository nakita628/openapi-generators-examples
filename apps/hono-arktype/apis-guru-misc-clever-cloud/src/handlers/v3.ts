import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v3Handler = new Hono()
  .get('/v3/logs/:appId', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:appId/drains', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:appId/drains', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:appId/drains/:idOrUrl', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/logs/:appId/logs-chunked', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:appId/logs-socket', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
