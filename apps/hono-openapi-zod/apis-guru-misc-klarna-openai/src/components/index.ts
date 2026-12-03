import * as z from 'zod'

export const ProductSchema = z
  .object({
    attributes: z.array(z.string()).exactOptional(),
    name: z.string().exactOptional(),
    price: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const ProductResponseSchema = z
  .object({ products: z.array(ProductSchema).exactOptional() })
  .meta({ ref: 'ProductResponse' })

export type ProductResponse = z.infer<typeof ProductResponseSchema>
