import { t, type UnwrapSchema } from 'elysia'

export const ProductAttributeValueUnsetJsonModel = {
  ProductAttributeValueUnsetQuery: t.Object({
    product_id: t.String(),
    attribute_id: t.String(),
    store_id: t.Optional(t.String()),
    include_default: t.Optional(t.Boolean({ default: false })),
    reindex: t.Optional(t.Boolean({ default: true })),
    clear_cache: t.Optional(t.Boolean({ default: true })),
  }),
  ProductAttributeValueUnsetResponse200: t.Object({
    result: t.Optional(t.Object({ success: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductAttributeValueUnsetJsonModel = {
  [k in keyof typeof ProductAttributeValueUnsetJsonModel]: UnwrapSchema<
    (typeof ProductAttributeValueUnsetJsonModel)[k]
  >
}
