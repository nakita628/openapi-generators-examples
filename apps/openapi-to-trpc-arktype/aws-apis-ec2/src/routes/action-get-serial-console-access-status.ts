import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetSerialConsoleAccessStatusRouter = t.router({
  getActionGetSerialConsoleAccessStatus: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'GetSerialConsoleAccessStatus'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSerialConsoleAccessStatus: t.procedure
    .input(type({ Action: "'GetSerialConsoleAccessStatus'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
