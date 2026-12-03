import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeMetricCollectionTypesRouter = t.router({
  getActionDescribeMetricCollectionTypes: t.procedure
    .input(type({ Action: "'DescribeMetricCollectionTypes'", Version: "'2011-01-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeMetricCollectionTypes: t.procedure
    .input(type({ Action: "'DescribeMetricCollectionTypes'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
