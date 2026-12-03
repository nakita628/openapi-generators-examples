import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeprovisionByoipCidrRouter = t.router({
  getActionDeprovisionByoipCidr: t.procedure
    .input(
      type({
        Cidr: 'string',
        'DryRun?': 'boolean',
        Action: "'DeprovisionByoipCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionByoipCidr: t.procedure
    .input(type({ Action: "'DeprovisionByoipCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
