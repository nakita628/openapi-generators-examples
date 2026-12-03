import { t, type UnwrapSchema } from 'elysia'

export const ProductVariantImageAddJsonModel = {
  ProductVariantImageAddResponse200: t.Object({
    result: t.Optional(
      t.Object({ id: t.Optional(t.String()), image_path: t.Optional(t.String()) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductVariantImageAddJsonModel = {
  [k in keyof typeof ProductVariantImageAddJsonModel]: UnwrapSchema<
    (typeof ProductVariantImageAddJsonModel)[k]
  >
}
