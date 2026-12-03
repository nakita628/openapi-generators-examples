import { t, type UnwrapSchema } from 'elysia'

export const ProductOptionAssignJsonModel = {
  ProductOptionAssignQuery: t.Object({
    product_id: t.String(),
    option_id: t.String(),
    required: t.Optional(t.Boolean({ default: false })),
    sort_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    option_values: t.Optional(t.String()),
    clear_cache: t.Optional(t.Boolean({ default: true })),
  }),
  ProductOptionAssignResponse200: t.Object({
    result: t.Optional(t.Object({ product_option_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductOptionAssignJsonModel = {
  [k in keyof typeof ProductOptionAssignJsonModel]: UnwrapSchema<
    (typeof ProductOptionAssignJsonModel)[k]
  >
}
