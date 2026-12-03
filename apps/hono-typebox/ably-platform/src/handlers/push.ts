import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PushSchema, DeviceDetailsSchema, RecipientSchema } from '../components'

export const pushHandler = new Hono()
  .get(
    '/push/deviceRegistrations',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        deviceId: Type.Optional(Type.String()),
        clientId: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/deviceRegistrations',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    tbValidator('json', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        deviceId: Type.Optional(Type.String()),
        clientId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id',
    tbValidator('param', Type.Object({ device_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push/deviceRegistrations/:device_id',
    tbValidator('param', Type.Object({ device_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    tbValidator('json', DeviceDetailsSchema),
    tbValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations/:device_id',
    tbValidator('param', Type.Object({ device_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push/deviceRegistrations/:device_id',
    tbValidator('param', Type.Object({ device_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    tbValidator('json', DeviceDetailsSchema),
    tbValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    tbValidator('param', Type.Object({ device_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channelSubscriptions',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        channel: Type.Optional(Type.String()),
        deviceId: Type.Optional(Type.String()),
        clientId: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/channelSubscriptions',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          channel: Type.Optional(Type.String({ description: 'Channel name.' })),
          deviceId: Type.Optional(
            Type.String({
              description: 'Must be set when clientId is empty, cannot be used with clientId.',
            }),
          ),
        }),
        Type.Object({
          channel: Type.Optional(Type.String({ description: 'Channel name.' })),
          clientId: Type.Optional(
            Type.String({
              description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
            }),
          ),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Union([
        Type.Object({
          channel: Type.Optional(Type.String({ description: 'Channel name.' })),
          deviceId: Type.Optional(
            Type.String({
              description: 'Must be set when clientId is empty, cannot be used with clientId.',
            }),
          ),
        }),
        Type.Object({
          channel: Type.Optional(Type.String({ description: 'Channel name.' })),
          clientId: Type.Optional(
            Type.String({
              description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/channelSubscriptions',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        channel: Type.Optional(Type.String()),
        deviceId: Type.Optional(Type.String()),
        clientId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channels',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/publish',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ recipient: RecipientSchema, push: Type.Optional(PushSchema) }),
    ),
    tbValidator(
      'form',
      Type.Object({ recipient: RecipientSchema, push: Type.Optional(PushSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
