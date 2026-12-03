import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelBundleTaskRouter = t.router({
  getActionCancelBundleTask: t.procedure
    .input(
      type({
        BundleId: 'string',
        'DryRun?': 'boolean',
        Action: "'CancelBundleTask'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelBundleTask: t.procedure
    .input(type({ Action: "'CancelBundleTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
