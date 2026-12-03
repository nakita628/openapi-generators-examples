import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InstallationSchema } from '../components'

export const installationHandler = new Hono()
  .get(
    '/installation',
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
  .post(
    '/installation',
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
    sValidator('json', InstallationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/installation/:installationID/server-public-key',
    sValidator(
      'param',
      type({
        installationID: type('string').pipe((data, ctx) => {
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
    '/installation/:itemId',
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
