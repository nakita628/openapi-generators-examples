import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateNumberBlockOrderRequestSchema } from '../components'

export const numberBlockOrdersHandler = new Hono()
  .get(
    '/number_block_orders',
    tbValidator(
      'query',
      Type.Object({
        'filter[status]': Type.Optional(Type.String({ examples: ['pending'] })),
        'filter[created_at][gt]': Type.Optional(
          Type.String({ examples: ['2018-01-01T00:00:00.000000Z'] }),
        ),
        'filter[created_at][lt]': Type.Optional(
          Type.String({ examples: ['2018-01-01T00:00:00.000000Z'] }),
        ),
        'filter[phone_numbers.starting_number]': Type.Optional(
          Type.String({ examples: ['+19705555000'] }),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number_block_orders', tbValidator('json', CreateNumberBlockOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_block_orders/:number_block_order_id',
    tbValidator('param', Type.Object({ number_block_order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
