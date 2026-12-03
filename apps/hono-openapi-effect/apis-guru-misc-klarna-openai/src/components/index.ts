import { Schema } from 'effect'

export const ProductSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductResponseSchema = Schema.Struct({
  products: Schema.optionalKey(Schema.Array(ProductSchema)),
}).annotate({ identifier: 'ProductResponse' })

export type ProductResponse = Schema.Schema.Type<typeof ProductResponseSchema>
