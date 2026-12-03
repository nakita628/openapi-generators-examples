import { defineHandler } from 'hono/factory'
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

export const getPublicOpenaiV0ProductsHandler = defineHandler({
  query: v.object({
    q: v.string(),
    size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    budget: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: ProductResponseSchema,
})
