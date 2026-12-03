import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SearchResultOfTrendingEntrySchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
} from '../components'

const t = initTRPC.create()

export const TrendingRouter = t.router({
  getTrendingCategories: t.procedure
    .output(
      type({
        'Response?': TrendingTrendingCategoriesSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendingCategoriesCategoryIdPageNumber: t.procedure
    .input(
      type({
        categoryId: 'string',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfTrendingEntrySchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendingDetailsTrendingEntryTypeIdentifier: t.procedure
    .input(
      type({
        identifier: 'string',
        trendingEntryType: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The known entity types that you can have returned from Trending.'),
      }),
    )
    .output(
      type({
        'Response?': TrendingTrendingDetailSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
