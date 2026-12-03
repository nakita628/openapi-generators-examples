import { t } from 'elysia'

export const ProductSchema = t.Object(
  {
    attributes: t.Optional(t.Array(t.String())),
    name: t.Optional(t.String()),
    price: t.Optional(t.String()),
    url: t.Optional(t.String()),
  },
  { title: 'Product' },
)

export const ProductResponseSchema = t.Object(
  { products: t.Optional(t.Array(ProductSchema)) },
  { title: 'ProductResponse' },
)
