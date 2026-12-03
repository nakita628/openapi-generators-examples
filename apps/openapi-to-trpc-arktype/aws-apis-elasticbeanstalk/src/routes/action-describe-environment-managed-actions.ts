import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeEnvironmentManagedActionsRouter = t.router({
  getActionDescribeEnvironmentManagedActions: t.procedure
    .input(
      type({
        'EnvironmentName?': 'string',
        'EnvironmentId?': 'string',
        'Status?': "'Scheduled' | 'Pending' | 'Running' | 'Unknown'",
        Action: "'DescribeEnvironmentManagedActions'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentManagedActions: t.procedure
    .input(type({ Action: "'DescribeEnvironmentManagedActions'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
