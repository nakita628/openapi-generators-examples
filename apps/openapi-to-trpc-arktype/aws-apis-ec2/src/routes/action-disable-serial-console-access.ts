import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableSerialConsoleAccessRouter = t.router({
  getActionDisableSerialConsoleAccess: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'DisableSerialConsoleAccess'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableSerialConsoleAccess: t.procedure
    .input(type({ Action: "'DisableSerialConsoleAccess'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
