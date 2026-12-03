import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v3Handler = new Hono()
  .get('/v3/logs/:appId', sValidator('param', v.object({ appId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:appId/drains', sValidator('param', v.object({ appId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:appId/drains', sValidator('param', v.object({ appId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/logs/:appId/drains/:idOrUrl',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-chunked',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-socket',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
