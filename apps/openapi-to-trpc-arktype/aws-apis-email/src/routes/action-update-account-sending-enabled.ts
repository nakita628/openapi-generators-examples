import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUpdateAccountSendingEnabledRouter = t.router({
  getActionUpdateAccountSendingEnabled: t.procedure
    .input(
      type({
        'Enabled?': 'boolean',
        Action: "'UpdateAccountSendingEnabled'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountSendingEnabled: t.procedure
    .input(type({ Action: "'UpdateAccountSendingEnabled'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
