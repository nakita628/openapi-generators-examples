import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateSubNumberOrderRequestSchema } from '../components'

export const subNumberOrdersHandler = new Hono()
  .get(
    '/sub_number_orders',
    sValidator(
      'query',
      z.object({
        'filter[user_id]': z
          .uuid()
          .meta({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] })
          .exactOptional(),
        'filter[order_request_id]': z
          .uuid()
          .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] })
          .exactOptional(),
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[phone_number_type]': z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[phone_numbers_count]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sub_number_orders/:sub_number_order_id',
    sValidator('param', z.object({ sub_number_order_id: z.string() })),
    sValidator(
      'query',
      z.object({ 'filter[include_phone_numbers]': z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sub_number_orders/:sub_number_order_id',
    sValidator('param', z.object({ sub_number_order_id: z.string() })),
    sValidator('json', UpdateSubNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
