import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SimCardOrderCreateSchema } from '../components'

export const simCardOrdersHandler = new Hono()
  .get(
    '/sim_card_orders',
    tbValidator(
      'query',
      Type.Object({
        'filter[created_at]': Type.Optional(
          Type.String({ examples: ['2018-02-02T22:25:27.521Z'] }),
        ),
        'filter[updated_at]': Type.Optional(
          Type.String({ examples: ['2018-02-02T22:25:27.521Z'] }),
        ),
        'filter[quantity]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[cost.amount]': Type.Optional(Type.String({ examples: ['2.53'] })),
        'filter[cost.currency]': Type.Optional(Type.String({ examples: ['USD'] })),
        'filter[address.id]': Type.Optional(Type.String({ examples: ['1293384261075731499'] })),
        'filter[address.street_address]': Type.Optional(
          Type.String({ examples: ['311 W Superior St'] }),
        ),
        'filter[address.extended_address]': Type.Optional(Type.String({ examples: ['Suite 504'] })),
        'filter[address.locality]': Type.Optional(Type.String({ examples: ['Chicago'] })),
        'filter[address.administrative_area]': Type.Optional(Type.String({ examples: ['IL'] })),
        'filter[address.country_code]': Type.Optional(Type.String({ examples: ['US'] })),
        'filter[address.postal_code]': Type.Optional(Type.String({ examples: ['60654'] })),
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
  .post('/sim_card_orders', tbValidator('json', SimCardOrderCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim_card_orders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
