import { t, type UnwrapSchema } from 'elysia'

export const ProductsModel = {
  products_queryQuery: t.Object({
    location: t.Optional(t.Array(t.String())),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    office: t.Optional(t.Array(t.String({ pattern: '^[A-Z]{4}$' }))),
    wmoid: t.Optional(t.Array(t.String({ pattern: '^[A-Z]{4}\\d{2}$' }))),
    type: t.Optional(t.Array(t.String({ pattern: '^\\w{3}$' }))),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
  }),
  productParams: t.Object({ productId: t.String() }),
  products_typeParams: t.Object({ typeId: t.String() }),
  products_type_locationsParams: t.Object({ typeId: t.String() }),
  location_productsParams: t.Object({ locationId: t.String() }),
  products_type_locationParams: t.Object({ typeId: t.String(), locationId: t.String() }),
  latest_product_type_locationParams: t.Object({ typeId: t.String(), locationId: t.String() }),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}
