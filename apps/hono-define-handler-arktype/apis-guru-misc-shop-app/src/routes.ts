import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

export type SearchResponse = typeof SearchResponseSchema.infer

export const getOpenaiDetailsHandler = defineHandler({
  query: { '~standard': type({ ids: 'string' })['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getOpenaiSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'price_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'similar_to_id?': 'string',
      'num_results?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})
