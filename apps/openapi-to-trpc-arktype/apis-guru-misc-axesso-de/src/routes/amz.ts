import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const amzRouter = t.router({
  getAmzAmazonLookupBuyRecommendations: t.procedure
    .input(type({ url: 'string' }))
    .output(BuyRecommendationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonLookupProduct: t.procedure
    .input(type({ url: 'string', 'size?': 'string' }))
    .output(ProductDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonSearchByKeyword: t.procedure
    .input(
      type({
        keyword: 'string',
        domainCode: 'string',
        'sortBy?': 'string',
        'numberOfProducts?': 'number.integer',
      }),
    )
    .output(KeywordSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzSortOptions: t.procedure.output(SortOptionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
