import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inboundHandler = new Hono()
  .get(
    '/inbound/events',
    sValidator(
      'query',
      z.object({
        sender: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(500n)).default(100n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/inbound/events/:uuid', sValidator('param', z.object({ uuid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/inbound/attachments/:downloadToken',
    sValidator('param', z.object({ downloadToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
