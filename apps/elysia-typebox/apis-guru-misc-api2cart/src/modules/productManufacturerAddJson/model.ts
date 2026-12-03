import { t, type UnwrapSchema } from 'elysia'

export const ProductManufacturerAddJsonModel = {
  ProductManufacturerAddQuery: t.Object({ product_id: t.String(), manufacturer: t.String() }),
  ProductManufacturerAddResponse200: t.Object({
    result: t.Optional(t.Object({ manufacturer_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductManufacturerAddJsonModel = {
  [k in keyof typeof ProductManufacturerAddJsonModel]: UnwrapSchema<
    (typeof ProductManufacturerAddJsonModel)[k]
  >
}
