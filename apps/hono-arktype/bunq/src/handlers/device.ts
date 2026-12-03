import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deviceHandler = new Hono()
  .get(
    '/device/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device',
    sValidator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
