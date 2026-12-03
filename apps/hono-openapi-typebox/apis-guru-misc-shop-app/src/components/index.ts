import { Type, type Static } from 'typebox'

export const SearchResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object(
          {
            currency_code: Type.Optional(
              Type.String({ description: 'The currency that the price is in' }),
            ),
            description: Type.Optional(
              Type.String({ description: 'The description of the product' }),
            ),
            price: Type.Optional(Type.Number({ description: 'The price of the product' })),
            title: Type.Optional(Type.String({ description: 'The title of the product' })),
            url: Type.Optional(
              Type.String({ description: 'The url of the product page for this product' }),
            ),
          },
          { description: 'The list of products matching the search' },
        ),
      ),
    ),
  },
  { ref: 'searchResponse' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>
