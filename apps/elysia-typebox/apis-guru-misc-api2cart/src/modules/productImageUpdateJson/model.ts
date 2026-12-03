import { t, type UnwrapSchema } from 'elysia'

export const ProductImageUpdateJsonModel = {
  ProductImageUpdateQuery: t.Object({
    product_id: t.String(),
    image_name: t.Optional(t.String()),
    type: t.Optional(t.String({ default: 'additional' })),
    label: t.Optional(t.String()),
    position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.String(),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    hidden: t.Optional(t.Boolean()),
  }),
  ProductImageUpdateResponse200: t.Object({
    result: t.Optional(t.Object({ updated: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductImageUpdateJsonModel = {
  [k in keyof typeof ProductImageUpdateJsonModel]: UnwrapSchema<
    (typeof ProductImageUpdateJsonModel)[k]
  >
}
