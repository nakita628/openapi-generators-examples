import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeStackResourcesRouter = t.router({
  getActionDescribeStackResources: t.procedure
    .input(
      type({
        'StackName?': 'string',
        'LogicalResourceId?': 'string',
        'PhysicalResourceId?': 'string',
        Action: "'DescribeStackResources'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResources: t.procedure
    .input(type({ Action: "'DescribeStackResources'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
