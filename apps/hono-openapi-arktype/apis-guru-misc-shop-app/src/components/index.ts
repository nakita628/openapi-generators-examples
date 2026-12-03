import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SearchResponseSchema = type({
  'results?': type(
    type({
      'currency_code?': type('string').describe('The currency that the price is in'),
      'description?': type('string').describe('The description of the product'),
      'price?': type('number').describe('The price of the product'),
      'title?': type('string').describe('The title of the product'),
      'url?': type('string').describe('The url of the product page for this product'),
    }).describe('The list of products matching the search'),
  ).array(),
}).configure({ ref: 'searchResponse' })

export type SearchResponse = typeof SearchResponseSchema.infer
