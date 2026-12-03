import { type } from 'arktype'

export const ProductSchema = type({
  'attributes?': 'string[]',
  'name?': 'string',
  'price?': 'string',
  'url?': 'string',
})

export type Product = typeof ProductSchema.infer

export const ProductResponseSchema = type({ 'products?': type(ProductSchema).array() })

export type ProductResponse = typeof ProductResponseSchema.infer
