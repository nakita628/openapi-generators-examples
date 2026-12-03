import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeviceDetailsSchema, PushSchema, RecipientSchema } from '../components'

export const pushHandler = new Hono()
  .get(
    '/push/channelSubscriptions',
    sValidator(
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
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/channelSubscriptions',
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'channel?': 'string',
        'deviceId?': 'string',
        'clientId?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/channels',
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations',
    sValidator(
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
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/deviceRegistrations',
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    sValidator('json', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations',
    sValidator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'deviceId?': 'string',
        'clientId?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', type({ device_id: 'string' })),
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', type({ device_id: 'string' })),
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    sValidator('json', DeviceDetailsSchema),
    sValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', type({ device_id: 'string' })),
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push/deviceRegistrations/:device_id',
    sValidator('param', type({ device_id: 'string' })),
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    sValidator('json', DeviceDetailsSchema),
    sValidator('form', DeviceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    sValidator('param', type({ device_id: 'string' })),
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/publish',
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    sValidator('json', type({ 'push?': PushSchema, recipient: RecipientSchema })),
    sValidator('form', type({ 'push?': PushSchema, recipient: RecipientSchema })),
    (c) => { throw new Error('Not implemented') },
  )
