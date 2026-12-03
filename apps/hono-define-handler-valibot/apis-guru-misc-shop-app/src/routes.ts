import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SearchResponseSchema = v.partial(
  v.object({
    results: v.array(
      v.pipe(
        v.partial(
          v.object({
            currency_code: v.pipe(v.string(), v.description('The currency that the price is in')),
            description: v.pipe(v.string(), v.description('The description of the product')),
            price: v.pipe(v.number(), v.description('The price of the product')),
            title: v.pipe(v.string(), v.description('The title of the product')),
            url: v.pipe(v.string(), v.description('The url of the product page for this product')),
          }),
        ),
        v.description('The list of products matching the search'),
      ),
    ),
  }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const getOpenaiDetailsHandler = defineHandler({
  query: v.object({ ids: v.string() }),
  response: SearchResponseSchema,
})

export const getOpenaiSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      price_min: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      price_max: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      similar_to_id: v.string(),
      num_results: v.string(),
    }),
  ),
  response: SearchResponseSchema,
})
