import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeviceDetailsSchema, PushSchema, RecipientSchema } from '../components'

export const pushHandler = new Hono()
  .get(
    '/push/channelSubscriptions',
    sValidator(
      'query',
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/channelSubscriptions',
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
          deviceId: z
            .string()
            .meta({
              description: 'Must be set when clientId is empty, cannot be used with clientId.',
            })
            .exactOptional(),
        }),
        z.object({
          channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
          clientId: z
            .string()
            .meta({
              description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
            })
            .exactOptional(),
        }),
      ]),
    ),
    sValidator(
      'form',
      z.union([
        z.object({
          channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
          deviceId: z
            .string()
            .meta({
              description: 'Must be set when clientId is empty, cannot be used with clientId.',
            })
            .exactOptional(),
        }),
        z.object({
          channel: z.string().meta({ description: 'Channel name.' }).exactOptional(),
          clientId: z
            .string()
            .meta({
              description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
            })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/channelSubscriptions',
    sValidator(
      'query',
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channels',
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations',
    sValidator(
      'query',
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/deviceRegistrations',
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    sValidator('json', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations',
    sValidator(
      'query',
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', z.object({ device_id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', z.object({ device_id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    sValidator('json', DeviceDetailsSchema),
    sValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', z.object({ device_id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', z.object({ device_id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    sValidator('json', DeviceDetailsSchema),
    sValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    sValidator('param', z.object({ device_id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/publish',
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    sValidator('json', z.object({ push: PushSchema.exactOptional(), recipient: RecipientSchema })),
    sValidator('form', z.object({ push: PushSchema.exactOptional(), recipient: RecipientSchema })),
    (c) => { throw new Error('Not implemented') },
  )
