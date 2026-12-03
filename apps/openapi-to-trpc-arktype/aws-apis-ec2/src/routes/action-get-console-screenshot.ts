import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetConsoleScreenshotRouter = t.router({
  getActionGetConsoleScreenshot: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InstanceId: 'string',
        'WakeUp?': 'boolean',
        Action: "'GetConsoleScreenshot'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetConsoleScreenshot: t.procedure
    .input(type({ Action: "'GetConsoleScreenshot'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
