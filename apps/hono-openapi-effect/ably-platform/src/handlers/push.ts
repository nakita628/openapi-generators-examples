import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PushSchema, DeviceDetailsSchema, RecipientSchema, ErrorResponse } from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          deviceId: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeviceDetailsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          deviceId: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeviceDetailsSchema)),
    validator('form', Schema.toStandardSchemaV1(DeviceDetailsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeviceDetailsSchema)),
    validator('form', Schema.toStandardSchemaV1(DeviceDetailsSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ device_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceDetailsSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          channel: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
            deviceId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Must be set when clientId is empty, cannot be used with clientId.',
              }),
            ),
          }),
          Schema.Struct({
            channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
            clientId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
              }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
            deviceId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Must be set when clientId is empty, cannot be used with clientId.',
              }),
            ),
          }),
          Schema.Struct({
            channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
            clientId: Schema.optionalKey(
              Schema.String.annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          channel: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ recipient: RecipientSchema, push: Schema.optionalKey(PushSchema) }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ recipient: RecipientSchema, push: Schema.optionalKey(PushSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
