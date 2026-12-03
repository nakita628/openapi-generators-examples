import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DeviceServerSchema } from '../components'

export const deviceServerHandler = new Hono()
  .get(
    '/device-server',
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-server',
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', DeviceServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-server/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
