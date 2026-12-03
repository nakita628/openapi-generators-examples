import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTagsRouter = t.router({
  getActionDescribeTags: t.procedure
    .input(
      type({
        'Filters?': type(FilterSchema).array(),
        'NextToken?': 'string',
        'MaxRecords?': 'number.integer',
        Action: "'DescribeTags'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTags: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTags'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
