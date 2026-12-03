import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PushSchema, DeviceDetailsSchema, RecipientSchema, ErrorResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const pushHandler = new Hono()
  .get(
    '/push/deviceRegistrations',
    describeRoute({
      summary: 'List devices registered for receiving push notifications',
      operationId: 'getRegisteredPushDevices',
      description: 'List of device details of devices registed for push notifications.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'application/x-msgpack': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/deviceRegistrations',
    describeRoute({
      summary: 'Register a device for receiving push notifications',
      operationId: 'registerPushDevice',
      description:
        'Register a device’s details, including the information necessary to deliver push notifications to it. Requires "push-admin" capability.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'application/x-msgpack': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DeviceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations',
    describeRoute({
      summary: 'Unregister matching devices for push notifications',
      operationId: 'unregisterAllPushDevices',
      description:
        'Unregisters devices. All their subscriptions for receiving push notifications through channels will also be deleted.',
      tags: ['Push'],
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      operationId: 'getPushDeviceDetails',
      summary: 'Get a device registration',
      description: 'Get the full details of a device.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'application/x-msgpack': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      summary: 'Update a device registration',
      operationId: 'putPushDeviceDetails',
      description:
        'Device registrations can be upserted (the existing registration is replaced entirely) with a PUT operation. Only clientId, metadata and push.recipient are mutable.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'application/x-msgpack': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DeviceDetailsSchema)),
    validator('form', toStandardSchemaV1(DeviceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      summary: 'Unregister a single device for push notifications',
      operationId: 'unregisterPushDevice',
      description:
        'Unregisters a single device by its device ID. All its subscriptions for receiving push notifications through channels will also be deleted.',
      tags: ['Push'],
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      summary: 'Update a device registration',
      operationId: 'patchPushDeviceDetails',
      description:
        'Specific attributes of an existing registration can be updated. Only clientId, metadata and push.recipient are mutable.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'application/x-msgpack': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DeviceDetailsSchema)),
    validator('form', toStandardSchemaV1(DeviceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    describeRoute({
      summary: "Reset a registered device's update token",
      operationId: 'updatePushDeviceDetails',
      description: 'Gets an updated device details object.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'application/x-msgpack': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channelSubscriptions',
    describeRoute({
      summary: 'List channel subscriptions',
      operationId: 'getPushSubscriptionsOnChannels',
      description: 'Get a list of push notification subscriptions to channels.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/channelSubscriptions',
    describeRoute({
      summary: 'Subscribe a device to a channel',
      operationId: 'subscribePushDeviceToChannel',
      description:
        'Subscribe either a single device or all devices associated with a client ID to receive push notifications from messages sent to a channel.',
      tags: ['Push'],
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/channelSubscriptions',
    describeRoute({
      summary: "Delete a registered device's update token",
      operationId: 'deletePushDeviceDetails',
      description: 'Delete a device details object.',
      tags: ['Push'],
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channels',
    describeRoute({
      summary: 'List all channels with at least one subscribed device',
      operationId: 'getChannelsWithPushSubscribers',
      description: 'Returns a paginated response of channel names.',
      tags: ['Push'],
      responses: {
        '2XX': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/x-msgpack': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/publish',
    describeRoute({
      summary: 'Publish a push notification to device(s)',
      operationId: 'publishPushNotificationToDevices',
      description:
        'A convenience endpoint to deliver a push notification payload to a single device or set of devices identified by their client identifier.',
      tags: ['Push'],
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ recipient: RecipientSchema, push: Type.Optional(PushSchema) }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ recipient: RecipientSchema, push: Type.Optional(PushSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
