import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, SubNumberOrderSchema } from '../../components/schemas'

export const SubNumberOrdersModel = {
  listSubNumberOrdersQuery: t.Object({
    'filter[user_id]': t.Optional(
      t.String({ format: 'uuid', example: 'd70873cd-7c98-401a-81b6-b1ae08246995' }),
    ),
    'filter[order_request_id]': t.Optional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c293' }),
    ),
    'filter[country_code]': t.Optional(t.String({ example: 'US' })),
    'filter[phone_number_type]': t.Optional(t.String({ example: 'local' })),
    'filter[phone_numbers_count]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  listSubNumberOrdersResponse200: t.Object(
    { data: t.Optional(t.Array(SubNumberOrderSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Sub Number Orders Response' },
  ),
  retrieveSubNumberOrderParams: t.Object({ sub_number_order_id: t.String() }),
  retrieveSubNumberOrderQuery: t.Object({
    'filter[include_phone_numbers]': t.Optional(t.Boolean({ default: false })),
  }),
  retrieveSubNumberOrderResponse200: t.Object(
    { data: t.Optional(SubNumberOrderSchema) },
    { title: 'Sub Number Order Response' },
  ),
  updateSubNumberOrderParams: t.Object({ sub_number_order_id: t.String() }),
  updateSubNumberOrderResponse200: t.Object(
    { data: t.Optional(SubNumberOrderSchema) },
    { title: 'Sub Number Order Response' },
  ),
} as const

export type SubNumberOrdersModel = {
  [k in keyof typeof SubNumberOrdersModel]: UnwrapSchema<(typeof SubNumberOrdersModel)[k]>
}
