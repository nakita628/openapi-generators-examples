import * as v from 'valibot'

export const SearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(
        v.pipe(
          v.partial(
            v.object({
              currency_code: v.pipe(v.string(), v.description('The currency that the price is in')),
              description: v.pipe(v.string(), v.description('The description of the product')),
              price: v.pipe(v.number(), v.description('The price of the product')),
              title: v.pipe(v.string(), v.description('The title of the product')),
              url: v.pipe(
                v.string(),
                v.description('The url of the product page for this product'),
              ),
            }),
          ),
          v.description('The list of products matching the search'),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'searchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>
