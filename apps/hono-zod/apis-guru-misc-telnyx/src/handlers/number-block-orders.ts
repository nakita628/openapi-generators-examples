import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateNumberBlockOrderRequestSchema } from '../components'

export const numberBlockOrdersHandler = new Hono()
  .get(
    '/number_block_orders',
    sValidator(
      'query',
      z.object({
        'filter[status]': z
          .string()
          .meta({ examples: ['pending'] })
          .exactOptional(),
        'filter[created_at][gt]': z
          .string()
          .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
          .exactOptional(),
        'filter[created_at][lt]': z
          .string()
          .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
          .exactOptional(),
        'filter[phone_numbers.starting_number]': z
          .string()
          .meta({ examples: ['+19705555000'] })
          .exactOptional(),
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
  .post('/number_block_orders', sValidator('json', CreateNumberBlockOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_block_orders/:number_block_order_id',
    sValidator('param', z.object({ number_block_order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
