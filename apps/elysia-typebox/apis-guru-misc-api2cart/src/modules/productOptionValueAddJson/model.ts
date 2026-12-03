import { t, type UnwrapSchema } from 'elysia'

export const ProductOptionValueAddJsonModel = {
  ProductOptionValueAddQuery: t.Object({
    product_id: t.String(),
    option_id: t.String(),
    option_value: t.String(),
    sort_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    clear_cache: t.Optional(t.Boolean({ default: true })),
  }),
  ProductOptionValueAddResponse200: t.Object({
    result: t.Optional(t.Object({ option_value_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductOptionValueAddJsonModel = {
  [k in keyof typeof ProductOptionValueAddJsonModel]: UnwrapSchema<
    (typeof ProductOptionValueAddJsonModel)[k]
  >
}
