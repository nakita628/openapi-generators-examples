import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BundleIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeBundleTasksRouter = t.router({
  getActionDescribeBundleTasks: t.procedure
    .input(
      type({
        'BundleId?': type(type(BundleIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeBundleTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeBundleTasks: t.procedure
    .input(type({ Action: "'DescribeBundleTasks'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
