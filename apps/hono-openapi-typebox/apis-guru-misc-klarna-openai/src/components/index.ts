import { Type, type Static } from 'typebox'

export const ProductSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(Type.String()),
    price: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const ProductResponseSchema = Type.Object(
  { products: Type.Optional(Type.Array(ProductSchema)) },
  { ref: 'ProductResponse' },
)

export type ProductResponse = Static<typeof ProductResponseSchema>
