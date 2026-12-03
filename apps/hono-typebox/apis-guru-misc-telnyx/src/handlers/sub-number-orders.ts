import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdateSubNumberOrderRequestSchema } from '../components'

export const subNumberOrdersHandler = new Hono()
  .get(
    '/sub_number_orders',
    tbValidator(
      'query',
      Type.Object({
        'filter[user_id]': Type.Optional(
          Type.String({ format: 'uuid', examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
        ),
        'filter[order_request_id]': Type.Optional(
          Type.String({ format: 'uuid', examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] }),
        ),
        'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
        'filter[phone_number_type]': Type.Optional(Type.String({ examples: ['local'] })),
        'filter[phone_numbers_count]': Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sub_number_orders/:sub_number_order_id',
    tbValidator('param', Type.Object({ sub_number_order_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[include_phone_numbers]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sub_number_orders/:sub_number_order_id',
    tbValidator('param', Type.Object({ sub_number_order_id: Type.String() })),
    tbValidator('json', UpdateSubNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
