import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CancellationRequestSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigUpdateSchema,
  NetworkServiceConfigUpdatePartialSchema,
} from '../components'

export const networkServiceConfigsHandler = new Hono()
  .get(
    '/network-service-configs',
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
        inner_vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        outer_vlan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        capacity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        network_service: Type.Optional(Type.String()),
        connection: Type.Optional(Type.String()),
        product_offering: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-service-configs',
    tbValidator('json', NetworkServiceConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-service-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', NetworkServiceConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-service-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-service-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', NetworkServiceConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id/cancellation-policy',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ decommission_at: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
