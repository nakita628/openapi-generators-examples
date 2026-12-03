import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteIpamPoolRouter = t.router({
  getActionDeleteIpamPool: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamPoolId: 'string',
        Action: "'DeleteIpamPool'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamPool: t.procedure
    .input(type({ Action: "'DeleteIpamPool'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
