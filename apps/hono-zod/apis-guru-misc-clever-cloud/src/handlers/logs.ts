import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logsHandler = new Hono()
  .get('/logs/drains', (c) => { throw new Error('Not implemented') })
  .put('/logs/drains/:drainId', sValidator('param', z.object({ drainId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/logs-chunked/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ download: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-socket/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/:appId/drains', sValidator('param', z.object({ appId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/logs/:appId/drains', sValidator('param', z.object({ appId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/:appId/drains/:idOrUrl',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/:appId/drains/:idOrUrl',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/:appId/sse', sValidator('param', z.object({ appId: z.string() })), (c) => { throw new Error('Not implemented') })
