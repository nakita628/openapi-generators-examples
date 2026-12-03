import { t, type UnwrapSchema } from 'elysia'

export const ProductsModel = {
  getProductsQuery: t.Object({
    latitude: t.Number({ format: 'double' }),
    longitude: t.Number({ format: 'double' }),
  }),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}
