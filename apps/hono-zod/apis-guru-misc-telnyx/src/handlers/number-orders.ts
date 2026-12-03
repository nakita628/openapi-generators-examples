import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateNumberOrderRequestSchema, UpdateNumberOrderRequestSchema } from '../components'

export const numberOrdersHandler = new Hono()
  .get(
    '/number_orders',
    sValidator(
      'query',
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'filter[phone_numbers_count]': z.string().exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[requirements_met]': z.stringbool().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number_orders', sValidator('json', CreateNumberOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_orders/:number_order_id',
    sValidator('param', z.object({ number_order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_orders/:number_order_id',
    sValidator('param', z.object({ number_order_id: z.string() })),
    sValidator('json', UpdateNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
