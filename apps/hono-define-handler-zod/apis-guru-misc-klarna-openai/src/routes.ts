import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ProductSchema = z.object({
  attributes: z.array(z.string()).exactOptional(),
  name: z.string().exactOptional(),
  price: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type Product = z.infer<typeof ProductSchema>

export const ProductResponseSchema = z.object({ products: z.array(ProductSchema).exactOptional() })

export type ProductResponse = z.infer<typeof ProductResponseSchema>

export const getPublicOpenaiV0ProductsHandler = defineHandler({
  query: z.object({
    q: z.string(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    budget: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ProductResponseSchema,
})
