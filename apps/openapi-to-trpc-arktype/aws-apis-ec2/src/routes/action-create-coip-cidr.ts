import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateCoipCidrRouter = t.router({
  getActionCreateCoipCidr: t.procedure
    .input(
      type({
        Cidr: 'string',
        CoipPoolId: 'string',
        'DryRun?': 'boolean',
        Action: "'CreateCoipCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCoipCidr: t.procedure
    .input(type({ Action: "'CreateCoipCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
