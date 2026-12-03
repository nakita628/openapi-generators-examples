import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeStackResourceRouter = t.router({
  getActionDescribeStackResource: t.procedure
    .input(
      type({
        StackName: 'string',
        LogicalResourceId: 'string',
        Action: "'DescribeStackResource'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResource: t.procedure
    .input(type({ Action: "'DescribeStackResource'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
