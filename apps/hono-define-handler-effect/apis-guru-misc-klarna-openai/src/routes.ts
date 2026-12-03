import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ProductSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductResponseSchema = Schema.Struct({
  products: Schema.optionalKey(Schema.Array(ProductSchema)),
})

export type ProductResponse = Schema.Schema.Type<typeof ProductResponseSchema>

export const getPublicOpenaiV0ProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      budget: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductResponseSchema),
})
