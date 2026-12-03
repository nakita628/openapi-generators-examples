import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const SearchResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency_code: Schema.optionalKey(
          Schema.String.annotate({ description: 'The currency that the price is in' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The description of the product' }),
        ),
        price: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The price of the product' }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'The title of the product' }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ description: 'The url of the product page for this product' }),
        ),
      }).annotate({ description: 'The list of products matching the search' }),
    ),
  ),
})

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const getOpenaiDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const getOpenaiSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      price_min: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      price_max: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      similar_to_id: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})
