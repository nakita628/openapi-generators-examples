import { t, type UnwrapSchema } from 'elysia'

export const ProductAttributeValueSetJsonModel = {
  ProductAttributeValueSetQuery: t.Object({
    product_id: t.String(),
    attribute_id: t.Optional(t.String()),
    attribute_group_id: t.Optional(t.String()),
    attribute_name: t.Optional(t.String()),
    value: t.Optional(t.String()),
    value_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lang_id: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
  ProductAttributeValueSetResponse200: t.Object({
    result: t.Optional(
      t.Object({
        attribute_id: t.Optional(t.String()),
        product_id: t.Optional(t.String()),
        value_id: t.Optional(t.String()),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductAttributeValueSetJsonModel = {
  [k in keyof typeof ProductAttributeValueSetJsonModel]: UnwrapSchema<
    (typeof ProductAttributeValueSetJsonModel)[k]
  >
}
