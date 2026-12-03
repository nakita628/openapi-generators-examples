import { t, type UnwrapSchema } from 'elysia'

export const OrderShipmentListJsonModel = {
  OrderShipmentListQuery: t.Object({
    order_id: t.String(),
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'id,order_id,items,tracking_numbers' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
} as const

export type OrderShipmentListJsonModel = {
  [k in keyof typeof OrderShipmentListJsonModel]: UnwrapSchema<
    (typeof OrderShipmentListJsonModel)[k]
  >
}
