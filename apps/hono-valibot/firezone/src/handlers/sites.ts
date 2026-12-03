import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  GatewayCreateRequestSchema,
  GatewayUpdateRequestSchema,
  SiteUpdateRequestSchema,
  SiteCreateRequestSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites/:site_id/gateways/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/gateways/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    sValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateways/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id/gateways/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    sValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sites', sValidator('json', SiteCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sites/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/gateways',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
          name: v.string(),
          ipv4: v.string(),
          ipv6: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', GatewayCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token/rotate',
    sValidator('param', v.object({ site_id: v.string(), gateway_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token',
    sValidator('param', v.object({ site_id: v.string(), gateway_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
