import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeletePublicIpv4PoolRouter = t.router({
  getActionDeletePublicIpv4Pool: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PoolId: 'string',
        Action: "'DeletePublicIpv4Pool'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePublicIpv4Pool: t.procedure
    .input(type({ Action: "'DeletePublicIpv4Pool'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
