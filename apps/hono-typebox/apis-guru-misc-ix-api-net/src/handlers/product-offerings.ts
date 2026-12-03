import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        type: Type.Optional(
          Type.Union([
            Type.Literal('exchange_lan'),
            Type.Literal('p2p_vc'),
            Type.Literal('mp2mp_vc'),
            Type.Literal('p2mp_vc'),
            Type.Literal('cloud_vc'),
          ]),
        ),
        name: Type.Optional(Type.String()),
        handover_metro_area: Type.Optional(Type.String()),
        handover_metro_area_network: Type.Optional(Type.String()),
        service_metro_area: Type.Optional(Type.String()),
        service_metro_area_network: Type.Optional(Type.String()),
        service_provider: Type.Optional(Type.String()),
        downgrade_allowed: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('true')])),
        upgrade_allowed: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        bandwidth: Type.Optional(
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
        physical_port_speed: Type.Optional(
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
        service_provider_region: Type.Optional(Type.String()),
        service_provider_pop: Type.Optional(Type.String()),
        delivery_method: Type.Optional(
          Type.Union([Type.Literal('dedicated'), Type.Literal('shared')]),
        ),
        cloud_key: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product-offerings/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
