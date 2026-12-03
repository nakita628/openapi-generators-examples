import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  GatewayCreateRequestSchema,
  GatewayUpdateRequestSchema,
  SiteUpdateRequestSchema,
  SiteCreateRequestSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites/:site_id/gateways/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/gateways/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    sValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateways/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id/gateways/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    sValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sites', sValidator('json', SiteCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sites/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/gateways',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ipv4: z.string().exactOptional(),
        ipv6: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', GatewayCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token/rotate',
    sValidator('param', z.object({ site_id: z.string(), gateway_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token',
    sValidator('param', z.object({ site_id: z.string(), gateway_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
