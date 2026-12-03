import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CancellationRequestSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestSchema,
  NetworkServiceRequestPartialSchema,
} from '../components'

export const networkServicesHandler = new Hono()
  .get(
    '/network-services',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        state: Type.Optional(Type.String()),
        state__is_not: Type.Optional(Type.String()),
        managing_account: Type.Optional(Type.String()),
        consuming_account: Type.Optional(Type.String()),
        external_ref: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('exchange_lan'),
            Type.Literal('p2p_vc'),
            Type.Literal('p2mp_vc'),
            Type.Literal('mp2mp_vc'),
            Type.Literal('cloud_vc'),
          ]),
        ),
        pop: Type.Optional(Type.String()),
        product_offering: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/network-services', tbValidator('json', NetworkServiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/network-services/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-services/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', NetworkServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-services/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', NetworkServiceRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/cancellation-policy',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ decommission_at: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/change-request',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services/:id/change-request',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', NetworkServiceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id/change-request',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
