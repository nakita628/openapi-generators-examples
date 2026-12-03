import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateSubNumberOrderRequestSchema } from '../components'

export const subNumberOrdersHandler = new Hono()
  .get(
    '/sub_number_orders',
    sValidator(
      'query',
      type({
        'filter[user_id]?': 'string.uuid',
        'filter[order_request_id]?': 'string.uuid',
        'filter[country_code]?': 'string',
        'filter[phone_number_type]?': 'string',
        'filter[phone_numbers_count]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sub_number_orders/:sub_number_order_id',
    sValidator('param', type({ sub_number_order_id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[include_phone_numbers]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sub_number_orders/:sub_number_order_id',
    sValidator('param', type({ sub_number_order_id: 'string' })),
    sValidator('json', UpdateSubNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
