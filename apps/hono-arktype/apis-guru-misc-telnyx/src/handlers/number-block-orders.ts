import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateNumberBlockOrderRequestSchema } from '../components'

export const numberBlockOrdersHandler = new Hono()
  .get(
    '/number_block_orders',
    sValidator(
      'query',
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers.starting_number]?': 'string',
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
  .post('/number_block_orders', sValidator('json', CreateNumberBlockOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_block_orders/:number_block_order_id',
    sValidator('param', type({ number_block_order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
