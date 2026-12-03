import * as v from 'valibot'

export const ProductSchema = v.partial(
  v.object({
    attributes: v.array(v.string()),
    name: v.string(),
    price: v.string(),
    url: v.string(),
  }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductResponseSchema = v.partial(v.object({ products: v.array(ProductSchema) }))

export type ProductResponse = v.InferOutput<typeof ProductResponseSchema>
