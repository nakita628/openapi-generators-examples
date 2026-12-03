import { t, type UnwrapSchema } from 'elysia'

export const BasketItemAddJsonModel = {
  BasketItemAddQuery: t.Object({
    customer_id: t.String(),
    product_id: t.String(),
    variant_id: t.Optional(t.String()),
    quantity: t.Optional(t.Number({ default: 0 })),
    store_id: t.Optional(t.String()),
  }),
  BasketItemAddResponse200: t.Object({
    result: t.Optional(t.Object({ added: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type BasketItemAddJsonModel = {
  [k in keyof typeof BasketItemAddJsonModel]: UnwrapSchema<(typeof BasketItemAddJsonModel)[k]>
}
