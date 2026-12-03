import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionWithdrawByoipCidrRouter = t.router({
  getActionWithdrawByoipCidr: t.procedure
    .input(
      type({
        Cidr: 'string',
        'DryRun?': 'boolean',
        Action: "'WithdrawByoipCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionWithdrawByoipCidr: t.procedure
    .input(type({ Action: "'WithdrawByoipCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
