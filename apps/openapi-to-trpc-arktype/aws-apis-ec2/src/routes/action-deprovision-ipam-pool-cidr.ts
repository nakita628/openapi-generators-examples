import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeprovisionIpamPoolCidrRouter = t.router({
  getActionDeprovisionIpamPoolCidr: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamPoolId: 'string',
        'Cidr?': 'string',
        Action: "'DeprovisionIpamPoolCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionIpamPoolCidr: t.procedure
    .input(type({ Action: "'DeprovisionIpamPoolCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
