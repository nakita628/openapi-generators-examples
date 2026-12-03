import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSendDiagnosticInterruptRouter = t.router({
  getActionSendDiagnosticInterrupt: t.procedure
    .input(
      type({
        InstanceId: 'string',
        'DryRun?': 'boolean',
        Action: "'SendDiagnosticInterrupt'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendDiagnosticInterrupt: t.procedure
    .input(type({ Action: "'SendDiagnosticInterrupt'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
