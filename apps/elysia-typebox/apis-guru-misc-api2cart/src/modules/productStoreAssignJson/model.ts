import { t, type UnwrapSchema } from 'elysia'

export const ProductStoreAssignJsonModel = {
  ProductStoreAssignQuery: t.Object({ product_id: t.String(), store_id: t.String() }),
  ProductStoreAssignResponse200: t.Object({
    result: t.Optional(
      t.Object({ updated_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductStoreAssignJsonModel = {
  [k in keyof typeof ProductStoreAssignJsonModel]: UnwrapSchema<
    (typeof ProductStoreAssignJsonModel)[k]
  >
}
