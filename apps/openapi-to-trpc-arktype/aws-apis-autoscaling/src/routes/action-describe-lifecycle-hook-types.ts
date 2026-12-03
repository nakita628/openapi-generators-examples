import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeLifecycleHookTypesRouter = t.router({
  getActionDescribeLifecycleHookTypes: t.procedure
    .input(type({ Action: "'DescribeLifecycleHookTypes'", Version: "'2011-01-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLifecycleHookTypes: t.procedure
    .input(type({ Action: "'DescribeLifecycleHookTypes'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
