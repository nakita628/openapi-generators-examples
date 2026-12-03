import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeviceDetailsSchema, PushSchema, RecipientSchema, ErrorResponse } from '../components'

export const pushHandler = new Hono()
  .get(
    '/push/channelSubscriptions',
    describeRoute({
      description: 'Get a list of push notification subscriptions to channels.',
      operationId: 'getPushSubscriptionsOnChannels',
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(DeviceDetailsSchema) } },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: 'List channel subscriptions',
      tags: ['Push'],
    }),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'channel?': 'string',
        'deviceId?': 'string',
        'clientId?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/channelSubscriptions',
    describeRoute({
      description:
        'Subscribe either a single device or all devices associated with a client ID to receive push notifications from messages sent to a channel.',
      operationId: 'subscribePushDeviceToChannel',
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
      summary: 'Subscribe a device to a channel',
      tags: ['Push'],
    }),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    validator(
      'json',
      type(
        type({
          'channel?': type('string').describe('Channel name.'),
          'deviceId?': type('string').describe(
            'Must be set when clientId is empty, cannot be used with clientId.',
          ),
        }),
      ).or(
        type({
          'channel?': type('string').describe('Channel name.'),
          'clientId?': type('string').describe(
            'Must be set when deviceId is empty, cannot be used with deviceId.',
          ),
        }),
      ),
    ),
    validator(
      'form',
      type(
        type({
          'channel?': type('string').describe('Channel name.'),
          'deviceId?': type('string').describe(
            'Must be set when clientId is empty, cannot be used with clientId.',
          ),
        }),
      ).or(
        type({
          'channel?': type('string').describe('Channel name.'),
          'clientId?': type('string').describe(
            'Must be set when deviceId is empty, cannot be used with deviceId.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/channelSubscriptions',
    describeRoute({
      description: 'Delete a device details object.',
      operationId: 'deletePushDeviceDetails',
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
      summary: "Delete a registered device's update token",
      tags: ['Push'],
    }),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'channel?': 'string',
        'deviceId?': 'string',
        'clientId?': 'string',
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channels',
    describeRoute({
      description: 'Returns a paginated response of channel names.',
      operationId: 'getChannelsWithPushSubscribers',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/x-msgpack': { schema: resolver(type('string[]')) },
            'text/html': { schema: resolver(type('string[]')) },
          },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: 'List all channels with at least one subscribed device',
      tags: ['Push'],
    }),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations',
    describeRoute({
      description: 'List of device details of devices registed for push notifications.',
      operationId: 'getRegisteredPushDevices',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(DeviceDetailsSchema) },
            'application/x-msgpack': { schema: resolver(DeviceDetailsSchema) },
            'text/html': { schema: resolver(DeviceDetailsSchema) },
          },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: 'List devices registered for receiving push notifications',
      tags: ['Push'],
    }),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'deviceId?': 'string',
        'clientId?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/deviceRegistrations',
    describeRoute({
      description:
        'Register a device’s details, including the information necessary to deliver push notifications to it. Requires "push-admin" capability.',
      operationId: 'registerPushDevice',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(DeviceDetailsSchema) },
            'application/x-msgpack': { schema: resolver(DeviceDetailsSchema) },
            'text/html': { schema: resolver(DeviceDetailsSchema) },
          },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: 'Register a device for receiving push notifications',
      tags: ['Push'],
    }),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    validator('json', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations',
    describeRoute({
      description:
        'Unregisters devices. All their subscriptions for receiving push notifications through channels will also be deleted.',
      operationId: 'unregisterAllPushDevices',
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
      summary: 'Unregister matching devices for push notifications',
      tags: ['Push'],
    }),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'deviceId?': 'string',
        'clientId?': 'string',
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      description: 'Get the full details of a device.',
      operationId: 'getPushDeviceDetails',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(DeviceDetailsSchema) },
            'application/x-msgpack': { schema: resolver(DeviceDetailsSchema) },
            'text/html': { schema: resolver(DeviceDetailsSchema) },
          },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: 'Get a device registration',
      tags: ['Push'],
    }),
    validator('param', type({ device_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      description:
        'Device registrations can be upserted (the existing registration is replaced entirely) with a PUT operation. Only clientId, metadata and push.recipient are mutable.',
      operationId: 'putPushDeviceDetails',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(DeviceDetailsSchema) },
            'application/x-msgpack': { schema: resolver(DeviceDetailsSchema) },
            'text/html': { schema: resolver(DeviceDetailsSchema) },
          },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: 'Update a device registration',
      tags: ['Push'],
    }),
    validator('param', type({ device_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    validator('json', DeviceDetailsSchema),
    validator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      description:
        'Unregisters a single device by its device ID. All its subscriptions for receiving push notifications through channels will also be deleted.',
      operationId: 'unregisterPushDevice',
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
      summary: 'Unregister a single device for push notifications',
      tags: ['Push'],
    }),
    validator('param', type({ device_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push/deviceRegistrations/:device_id',
    describeRoute({
      description:
        'Specific attributes of an existing registration can be updated. Only clientId, metadata and push.recipient are mutable.',
      operationId: 'patchPushDeviceDetails',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(DeviceDetailsSchema) },
            'application/x-msgpack': { schema: resolver(DeviceDetailsSchema) },
            'text/html': { schema: resolver(DeviceDetailsSchema) },
          },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: 'Update a device registration',
      tags: ['Push'],
    }),
    validator('param', type({ device_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    validator('json', DeviceDetailsSchema),
    validator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    describeRoute({
      description: 'Gets an updated device details object.',
      operationId: 'updatePushDeviceDetails',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(DeviceDetailsSchema) },
            'application/x-msgpack': { schema: resolver(DeviceDetailsSchema) },
            'text/html': { schema: resolver(DeviceDetailsSchema) },
          },
          description: 'OK',
        },
        default: ErrorResponse,
      },
      summary: "Reset a registered device's update token",
      tags: ['Push'],
    }),
    validator('param', type({ device_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/publish',
    describeRoute({
      description:
        'A convenience endpoint to deliver a push notification payload to a single device or set of devices identified by their client identifier.',
      operationId: 'publishPushNotificationToDevices',
      responses: { '2XX': { description: 'OK' }, default: ErrorResponse },
      summary: 'Publish a push notification to device(s)',
      tags: ['Push'],
    }),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    validator('json', type({ 'push?': PushSchema, recipient: RecipientSchema })),
    validator('form', type({ 'push?': PushSchema, recipient: RecipientSchema })),
    (c) => { throw new Error('Not implemented') },
  )
