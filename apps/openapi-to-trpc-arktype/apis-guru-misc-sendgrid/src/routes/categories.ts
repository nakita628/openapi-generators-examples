import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategoryStatsSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(type({ 'limit?': 'number.integer', 'category?': 'string', 'offset?': 'number.integer' }))
    .output(
      type(
        type({
          category: type('string').describe('A category used to group emails by broad topic.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesStats: t.procedure
    .input(
      type({
        start_date: 'string',
        'end_date?': 'string',
        categories: 'string',
        'limit?': 'number.integer <= 500',
        'offset?': 'number.integer',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    )
    .output(type(CategoryStatsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesStatsSums: t.procedure
    .input(
      type({
        'sort_by_metric?': 'string',
        'sort_by_direction?': "'desc' | 'asc'",
        start_date: 'string',
        'end_date?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
