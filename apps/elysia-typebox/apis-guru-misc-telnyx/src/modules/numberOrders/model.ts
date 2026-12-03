import { t, type UnwrapSchema } from 'elysia'
import {
  NumberOrderSchema,
  NumberOrderWithPhoneNumbersSchema,
  PaginationMetaSchema,
} from '../../components/schemas'

export const NumberOrdersModel = {
  listNumberOrdersQuery: t.Object({
    'filter[status]': t.Optional(t.String()),
    'filter[created_at][gt]': t.Optional(t.String()),
    'filter[created_at][lt]': t.Optional(t.String()),
    'filter[phone_numbers_count]': t.Optional(t.String()),
    'filter[customer_reference]': t.Optional(t.String()),
    'filter[requirements_met]': t.Optional(t.Boolean()),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listNumberOrdersResponse200: t.Object(
    { data: t.Optional(t.Array(NumberOrderSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Number Orders Response' },
  ),
  createNumberOrderResponse200: t.Object(
    { data: t.Optional(NumberOrderWithPhoneNumbersSchema) },
    { title: 'Number Order Response' },
  ),
  retrieveNumberOrderParams: t.Object({ number_order_id: t.String() }),
  retrieveNumberOrderResponse200: t.Object(
    { data: t.Optional(NumberOrderWithPhoneNumbersSchema) },
    { title: 'Number Order Response' },
  ),
  updateNumberOrderParams: t.Object({ number_order_id: t.String() }),
  updateNumberOrderResponse200: t.Object(
    { data: t.Optional(NumberOrderWithPhoneNumbersSchema) },
    { title: 'Number Order Response' },
  ),
} as const

export type NumberOrdersModel = {
  [k in keyof typeof NumberOrdersModel]: UnwrapSchema<(typeof NumberOrdersModel)[k]>
}
