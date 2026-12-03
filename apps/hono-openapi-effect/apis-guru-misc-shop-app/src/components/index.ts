import { Schema } from 'effect'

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
}).annotate({ identifier: 'searchResponse' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>
