import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v3Handler = new Hono()
  .get('/v3/logs/:appId', sValidator('param', z.object({ appId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:appId/drains', sValidator('param', z.object({ appId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:appId/drains', sValidator('param', z.object({ appId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/logs/:appId/drains/:idOrUrl',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-chunked',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-socket',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
