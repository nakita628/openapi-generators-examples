import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateNumberOrderRequestSchema, UpdateNumberOrderRequestSchema } from '../components'

export const numberOrdersHandler = new Hono()
  .get(
    '/number_orders',
    sValidator(
      'query',
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers_count]?': 'string',
        'filter[customer_reference]?': 'string',
        'filter[requirements_met]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .post('/number_orders', sValidator('json', CreateNumberOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_orders/:number_order_id',
    sValidator('param', type({ number_order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_orders/:number_order_id',
    sValidator('param', type({ number_order_id: 'string' })),
    sValidator('json', UpdateNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
