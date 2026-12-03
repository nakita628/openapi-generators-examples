import { t, type UnwrapSchema } from 'elysia'
import { NumberBlockOrderSchema, PaginationMetaSchema } from '../../components/schemas'

export const NumberBlockOrdersModel = {
  listNumberBlockOrdersQuery: t.Object({
    'filter[status]': t.Optional(t.String({ example: 'pending' })),
    'filter[created_at][gt]': t.Optional(t.String({ example: '2018-01-01T00:00:00.000000Z' })),
    'filter[created_at][lt]': t.Optional(t.String({ example: '2018-01-01T00:00:00.000000Z' })),
    'filter[phone_numbers.starting_number]': t.Optional(t.String({ example: '+19705555000' })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listNumberBlockOrdersResponse200: t.Object(
    { data: t.Optional(t.Array(NumberBlockOrderSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Number Block Orders Response' },
  ),
  createNumberBlockOrderResponse200: t.Object(
    { data: t.Optional(NumberBlockOrderSchema) },
    { title: 'Number Block Order Response' },
  ),
  retrieveNumberBlockOrderParams: t.Object({ number_block_order_id: t.String() }),
  retrieveNumberBlockOrderResponse200: t.Object(
    { data: t.Optional(NumberBlockOrderSchema) },
    { title: 'Number Block Order Response' },
  ),
} as const

export type NumberBlockOrdersModel = {
  [k in keyof typeof NumberBlockOrdersModel]: UnwrapSchema<(typeof NumberBlockOrdersModel)[k]>
}
