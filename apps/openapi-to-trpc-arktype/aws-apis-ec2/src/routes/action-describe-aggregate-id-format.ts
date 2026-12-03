import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeAggregateIdFormatRouter = t.router({
  getActionDescribeAggregateIdFormat: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'DescribeAggregateIdFormat'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAggregateIdFormat: t.procedure
    .input(type({ Action: "'DescribeAggregateIdFormat'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
