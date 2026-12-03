import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const privateWirelessGatewaysHandler = new Hono()
  .get(
    '/private_wireless_gateways',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[name]?': 'string',
        'filter[ip_range]?': 'string',
        'filter[region_code]?': 'string',
        'filter[created_at]?': 'string',
        'filter[updated_at]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/private_wireless_gateways',
    sValidator(
      'json',
      type({
        name: type('string').describe('The private wireless gateway name.'),
        network_id: type('string.uuid').describe(
          'The identification of the related network resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private_wireless_gateways/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private_wireless_gateways/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
