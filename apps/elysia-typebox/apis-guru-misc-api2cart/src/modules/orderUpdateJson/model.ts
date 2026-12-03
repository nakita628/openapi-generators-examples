import { t, type UnwrapSchema } from 'elysia'

export const OrderUpdateJsonModel = {
  OrderUpdateQuery: t.Object({
    order_id: t.String(),
    store_id: t.Optional(t.String()),
    order_status: t.Optional(t.String()),
    comment: t.Optional(t.String()),
    admin_comment: t.Optional(t.String()),
    admin_private_comment: t.Optional(t.String()),
    date_modified: t.Optional(t.String()),
    date_finished: t.Optional(t.String()),
    financial_status: t.Optional(t.String()),
    fulfillment_status: t.Optional(t.String()),
    order_payment_method: t.Optional(t.String()),
    send_notifications: t.Optional(t.Boolean({ default: false })),
  }),
  OrderUpdateResponse200: t.Object({
    result: t.Optional(
      t.Object({ updated_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderUpdateJsonModel = {
  [k in keyof typeof OrderUpdateJsonModel]: UnwrapSchema<(typeof OrderUpdateJsonModel)[k]>
}
