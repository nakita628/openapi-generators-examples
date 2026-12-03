import { t } from 'elysia'

export const SearchResponseSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object(
        {
          currency_code: t.Optional(t.String({ description: 'The currency that the price is in' })),
          description: t.Optional(t.String({ description: 'The description of the product' })),
          price: t.Optional(
            t.Number({ format: 'string', description: 'The price of the product' }),
          ),
          title: t.Optional(t.String({ description: 'The title of the product' })),
          url: t.Optional(
            t.String({ description: 'The url of the product page for this product' }),
          ),
        },
        { description: 'The list of products matching the search' },
      ),
    ),
  ),
})
