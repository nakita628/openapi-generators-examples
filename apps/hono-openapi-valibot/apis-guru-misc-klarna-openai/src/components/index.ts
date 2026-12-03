import * as v from 'valibot'

export const ProductSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.array(v.string()),
      name: v.string(),
      price: v.string(),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductResponseSchema = v.pipe(
  v.partial(v.object({ products: v.array(ProductSchema) })),
  v.metadata({ ref: 'ProductResponse' }),
)

export type ProductResponse = v.InferOutput<typeof ProductResponseSchema>
