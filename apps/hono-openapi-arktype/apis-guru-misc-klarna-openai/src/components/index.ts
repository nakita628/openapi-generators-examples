import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ProductSchema = type({
  'attributes?': 'string[]',
  'name?': 'string',
  'price?': 'string',
  'url?': 'string',
}).configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const ProductResponseSchema = type({ 'products?': type(ProductSchema).array() }).configure({
  ref: 'ProductResponse',
})

export type ProductResponse = typeof ProductResponseSchema.infer
