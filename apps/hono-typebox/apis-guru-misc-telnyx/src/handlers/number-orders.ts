import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateNumberOrderRequestSchema, UpdateNumberOrderRequestSchema } from '../components'

export const numberOrdersHandler = new Hono()
  .get(
    '/number_orders',
    tbValidator(
      'query',
      Type.Object({
        'filter[status]': Type.Optional(Type.String()),
        'filter[created_at][gt]': Type.Optional(Type.String()),
        'filter[created_at][lt]': Type.Optional(Type.String()),
        'filter[phone_numbers_count]': Type.Optional(Type.String()),
        'filter[customer_reference]': Type.Optional(Type.String()),
        'filter[requirements_met]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
  .post('/number_orders', tbValidator('json', CreateNumberOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_orders/:number_order_id',
    tbValidator('param', Type.Object({ number_order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_orders/:number_order_id',
    tbValidator('param', Type.Object({ number_order_id: Type.String() })),
    tbValidator('json', UpdateNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
