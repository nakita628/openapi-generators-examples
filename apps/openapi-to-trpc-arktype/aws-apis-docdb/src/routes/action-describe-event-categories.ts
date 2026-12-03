import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEventCategoriesRouter = t.router({
  getActionDescribeEventCategories: t.procedure
    .input(
      type({
        'SourceType?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeEventCategories'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEventCategories: t.procedure
    .input(type({ Action: "'DescribeEventCategories'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
