import { t, type UnwrapSchema } from 'elysia'

export const ProductOptionValueUpdateJsonModel = {
  ProductOptionValueUpdateQuery: t.Object({
    product_id: t.String(),
    option_id: t.String(),
    option_value_id: t.Integer({ maximum: 9007199254740991 }),
    option_value: t.String(),
    price: t.Optional(t.Number()),
    quantity: t.Optional(t.Number()),
    clear_cache: t.Optional(t.Boolean({ default: true })),
  }),
  ProductOptionValueUpdateResponse200: t.Object({
    result: t.Optional(
      t.Object({ updated_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductOptionValueUpdateJsonModel = {
  [k in keyof typeof ProductOptionValueUpdateJsonModel]: UnwrapSchema<
    (typeof ProductOptionValueUpdateJsonModel)[k]
  >
}
