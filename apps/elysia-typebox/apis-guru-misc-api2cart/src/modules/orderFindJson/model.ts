import { t, type UnwrapSchema } from 'elysia'
import { OrderSchema } from '../../components/schemas'

export const OrderFindJsonModel = {
  OrderFindQuery: t.Object({
    customer_id: t.Optional(t.String()),
    customer_email: t.Optional(t.String()),
    order_status: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(
      t.String({ default: 'order_id,customer,totals,address,items,bundles,status' }),
    ),
    exclude: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    financial_status: t.Optional(t.String()),
  }),
  OrderFindResponse200: t.Object({
    result: t.Optional(t.Object({ order: t.Optional(t.Array(OrderSchema)) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderFindJsonModel = {
  [k in keyof typeof OrderFindJsonModel]: UnwrapSchema<(typeof OrderFindJsonModel)[k]>
}
