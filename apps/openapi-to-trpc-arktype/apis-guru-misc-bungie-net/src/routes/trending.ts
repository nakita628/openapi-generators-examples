import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const TrendingRouter = t.router({
  getTrendingCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTrendingCategoriesCategoryIdPageNumber: t.procedure
    .input(
      type({
        categoryId: 'string',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendingDetailsTrendingEntryTypeIdentifier: t.procedure
    .input(
      type({
        identifier: 'string',
        trendingEntryType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
