import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCoipCidrRouter = t.router({
  getActionDeleteCoipCidr: t.procedure
    .input(
      type({
        Cidr: 'string',
        CoipPoolId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteCoipCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCoipCidr: t.procedure
    .input(type({ Action: "'DeleteCoipCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
