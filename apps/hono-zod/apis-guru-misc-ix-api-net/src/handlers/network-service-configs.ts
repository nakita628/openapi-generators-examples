import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        type: z.enum(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']).exactOptional(),
        inner_vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        outer_vlan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        capacity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        network_service: z.string().exactOptional(),
        connection: z.string().exactOptional(),
        product_offering: z.string().exactOptional(),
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
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-service-configs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', NetworkServiceConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-service-configs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-service-configs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', NetworkServiceConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id/cancellation-policy',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ decommission_at: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
