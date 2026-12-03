import { t, type UnwrapSchema } from 'elysia'

export const ProductOptionValueAssignJsonModel = {
  ProductOptionValueAssignQuery: t.Object({
    product_option_id: t.Integer({ maximum: 9007199254740991 }),
    option_value_id: t.Integer({ maximum: 9007199254740991 }),
    clear_cache: t.Optional(t.Boolean({ default: true })),
  }),
  ProductOptionValueAssignResponse200: t.Object({
    result: t.Optional(t.Object({ product_option_value_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductOptionValueAssignJsonModel = {
  [k in keyof typeof ProductOptionValueAssignJsonModel]: UnwrapSchema<
    (typeof ProductOptionValueAssignJsonModel)[k]
  >
}
