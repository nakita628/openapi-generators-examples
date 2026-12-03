import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteIpamResourceDiscoveryRouter = t.router({
  getActionDeleteIpamResourceDiscovery: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamResourceDiscoveryId: 'string',
        Action: "'DeleteIpamResourceDiscovery'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamResourceDiscovery: t.procedure
    .input(type({ Action: "'DeleteIpamResourceDiscovery'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
