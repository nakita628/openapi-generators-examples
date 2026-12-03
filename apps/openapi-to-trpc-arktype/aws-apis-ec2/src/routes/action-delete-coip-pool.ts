import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCoipPoolRouter = t.router({
  getActionDeleteCoipPool: t.procedure
    .input(
      type({
        CoipPoolId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteCoipPool'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCoipPool: t.procedure
    .input(type({ Action: "'DeleteCoipPool'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
