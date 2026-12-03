import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
        pop: z.string().exactOptional(),
        product_offering: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/network-services', sValidator('json', NetworkServiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/network-services/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-services/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', NetworkServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-services/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', NetworkServiceRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/cancellation-policy',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ decommission_at: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/change-request',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services/:id/change-request',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', NetworkServiceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id/change-request',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
