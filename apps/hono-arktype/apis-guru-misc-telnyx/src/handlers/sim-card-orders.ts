import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SimCardOrderCreateSchema } from '../components'

export const simCardOrdersHandler = new Hono()
  .get(
    '/sim_card_orders',
    sValidator(
      'query',
      type({
        'filter[created_at]?': 'string',
        'filter[updated_at]?': 'string',
        'filter[quantity]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[cost.amount]?': 'string',
        'filter[cost.currency]?': 'string',
        'filter[address.id]?': 'string',
        'filter[address.street_address]?': 'string',
        'filter[address.extended_address]?': 'string',
        'filter[address.locality]?': 'string',
        'filter[address.administrative_area]?': 'string',
        'filter[address.country_code]?': 'string',
        'filter[address.postal_code]?': 'string',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim_card_orders', sValidator('json', SimCardOrderCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/sim_card_orders/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
