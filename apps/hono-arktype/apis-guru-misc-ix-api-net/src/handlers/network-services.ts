import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CancellationRequestSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestSchema,
  NetworkServiceRequestPartialSchema,
} from '../components'

export const networkServicesHandler = new Hono()
  .get(
    '/network-services',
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
        'pop?': 'string',
        'product_offering?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/network-services', sValidator('json', NetworkServiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/network-services/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-services/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', NetworkServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-services/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', NetworkServiceRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/cancellation-policy',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('query', type({ 'decommission_at?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/change-request',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services/:id/change-request',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', NetworkServiceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id/change-request',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
