import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  IpAddressRequestSchema,
  IpAddressUpdateSchema,
  IpAddressUpdatePartialSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        managing_account: Type.Optional(Type.String()),
        consuming_account: Type.Optional(Type.String()),
        external_ref: Type.Optional(Type.String()),
        network_service: Type.Optional(Type.String()),
        network_service_config: Type.Optional(Type.String()),
        network_feature: Type.Optional(Type.String()),
        network_feature_config: Type.Optional(Type.String()),
        version: Type.Optional(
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
        fqdn: Type.Optional(Type.String()),
        prefix_length: Type.Optional(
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
        valid_not_before: Type.Optional(Type.String()),
        valid_not_after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ips', tbValidator('json', IpAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ips/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ips/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', IpAddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', IpAddressUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
