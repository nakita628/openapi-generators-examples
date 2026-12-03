import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableSerialConsoleAccessRouter = t.router({
  getActionEnableSerialConsoleAccess: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'EnableSerialConsoleAccess'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableSerialConsoleAccess: t.procedure
    .input(type({ Action: "'EnableSerialConsoleAccess'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
