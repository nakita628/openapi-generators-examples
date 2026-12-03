import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableFastLaunchRouter = t.router({
  getActionDisableFastLaunch: t.procedure
    .input(
      type({
        ImageId: 'string',
        'Force?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'DisableFastLaunch'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableFastLaunch: t.procedure
    .input(type({ Action: "'DisableFastLaunch'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
