import { t, type UnwrapSchema } from 'elysia'

export const OrderAddJsonModel = {
  OrderAddResponse200: t.Object({
    result: t.Optional(t.Object({ order_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderAddJsonModel = {
  [k in keyof typeof OrderAddJsonModel]: UnwrapSchema<(typeof OrderAddJsonModel)[k]>
}
