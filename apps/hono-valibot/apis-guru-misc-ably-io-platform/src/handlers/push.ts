import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeviceDetailsSchema, PushSchema, RecipientSchema } from '../components'

export const pushHandler = new Hono()
  .get(
    '/push/channelSubscriptions',
    sValidator(
      'query',
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        clientId: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/channelSubscriptions',
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            channel: v.pipe(v.string(), v.description('Channel name.')),
            deviceId: v.pipe(
              v.string(),
              v.description('Must be set when clientId is empty, cannot be used with clientId.'),
            ),
          }),
        ),
        v.partial(
          v.object({
            channel: v.pipe(v.string(), v.description('Channel name.')),
            clientId: v.pipe(
              v.string(),
              v.description('Must be set when deviceId is empty, cannot be used with deviceId.'),
            ),
          }),
        ),
      ]),
    ),
    sValidator(
      'form',
      v.union([
        v.partial(
          v.object({
            channel: v.pipe(v.string(), v.description('Channel name.')),
            deviceId: v.pipe(
              v.string(),
              v.description('Must be set when clientId is empty, cannot be used with clientId.'),
            ),
          }),
        ),
        v.partial(
          v.object({
            channel: v.pipe(v.string(), v.description('Channel name.')),
            clientId: v.pipe(
              v.string(),
              v.description('Must be set when deviceId is empty, cannot be used with deviceId.'),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/channelSubscriptions',
    sValidator(
      'query',
      v.partial(
        v.object({
          format: v.picklist(['json', 'jsonp', 'msgpack', 'html']),
          channel: v.string(),
          deviceId: v.string(),
          clientId: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channels',
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations',
    sValidator(
      'query',
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        deviceId: v.optional(v.string()),
        clientId: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/deviceRegistrations',
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    sValidator('json', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations',
    sValidator(
      'query',
      v.partial(
        v.object({
          format: v.picklist(['json', 'jsonp', 'msgpack', 'html']),
          deviceId: v.string(),
          clientId: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', v.object({ device_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', v.object({ device_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    sValidator('json', DeviceDetailsSchema),
    sValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', v.object({ device_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', v.object({ device_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    sValidator('json', DeviceDetailsSchema),
    sValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    sValidator('param', v.object({ device_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/publish',
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    sValidator('json', v.object({ push: v.optional(PushSchema), recipient: RecipientSchema })),
    sValidator('form', v.object({ push: v.optional(PushSchema), recipient: RecipientSchema })),
    (c) => { throw new Error('Not implemented') },
  )
