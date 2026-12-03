import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
          inner_vlan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          outer_vlan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          capacity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          network_service: v.string(),
          connection: v.string(),
          product_offering: v.string(),
        }),
      ),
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
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-service-configs/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', NetworkServiceConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-service-configs/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-service-configs/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', NetworkServiceConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id/cancellation-policy',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('query', v.partial(v.object({ decommission_at: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
