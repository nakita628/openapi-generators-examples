import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          state: v.string(),
          state__is_not: v.string(),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          type: v.picklist(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']),
          pop: v.string(),
          product_offering: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/network-services', sValidator('json', NetworkServiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/network-services/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-services/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', NetworkServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-services/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', NetworkServiceRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/cancellation-policy',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('query', v.partial(v.object({ decommission_at: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/change-request',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services/:id/change-request',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', NetworkServiceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id/change-request',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
