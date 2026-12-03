import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CancellationRequestSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigUpdateSchema,
  NetworkServiceConfigUpdatePartialSchema,
} from '../components'

export const networkServiceConfigsHandler = new Hono()
  .get(
    '/network-service-configs',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'state?': 'string',
        'state__is_not?': 'string',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'type?': "'exchange_lan' | 'p2p_vc' | 'p2mp_vc' | 'mp2mp_vc' | 'cloud_vc'",
        'inner_vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'outer_vlan?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'capacity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'network_service?': 'string',
        'connection?': 'string',
        'product_offering?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-service-configs',
    sValidator('json', NetworkServiceConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-service-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', NetworkServiceConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-service-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-service-configs/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', NetworkServiceConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id/cancellation-policy',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('query', type({ 'decommission_at?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
