import { type } from 'arktype'

export const ProductSchema = type({
  'attributes?': 'string[]',
  'name?': 'string',
  'price?': 'string',
  'url?': 'string',
})

export type ProductSchema = typeof ProductSchema.infer

export const ProductResponseSchema = type({ 'products?': type(ProductSchema).array() })

export type ProductResponseSchema = typeof ProductResponseSchema.infer
