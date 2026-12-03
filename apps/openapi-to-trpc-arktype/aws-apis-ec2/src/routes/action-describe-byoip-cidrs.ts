import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeByoipCidrsRouter = t.router({
  getActionDescribeByoipCidrs: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        MaxResults: 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': 'string',
        Action: "'DescribeByoipCidrs'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeByoipCidrs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeByoipCidrs'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
