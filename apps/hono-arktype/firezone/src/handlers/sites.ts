import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GatewayCreateRequestSchema,
  GatewayUpdateRequestSchema,
  SiteUpdateRequestSchema,
  SiteCreateRequestSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites/:site_id/gateways/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/gateways/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    sValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateways/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id/gateways/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    sValidator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sites', sValidator('json', SiteCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/sites/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/gateways',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
        'name?': 'string',
        'ipv4?': 'string',
        'ipv6?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', GatewayCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token/rotate',
    sValidator('param', type({ site_id: 'string', gateway_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token',
    sValidator('param', type({ site_id: 'string', gateway_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
