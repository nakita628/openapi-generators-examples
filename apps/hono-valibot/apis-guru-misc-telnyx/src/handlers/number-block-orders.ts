import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateNumberBlockOrderRequestSchema } from '../components'

export const numberBlockOrdersHandler = new Hono()
  .get(
    '/number_block_orders',
    sValidator(
      'query',
      v.object({
        'filter[status]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['pending'] }))),
        'filter[created_at][gt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
        ),
        'filter[created_at][lt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
        ),
        'filter[phone_numbers.starting_number]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['+19705555000'] })),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number_block_orders', sValidator('json', CreateNumberBlockOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_block_orders/:number_block_order_id',
    sValidator('param', v.object({ number_block_order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
