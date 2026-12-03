import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeprovisionPublicIpv4PoolCidrRouter = t.router({
  getActionDeprovisionPublicIpv4PoolCidr: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PoolId: 'string',
        Cidr: 'string',
        Action: "'DeprovisionPublicIpv4PoolCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionPublicIpv4PoolCidr: t.procedure
    .input(type({ Action: "'DeprovisionPublicIpv4PoolCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
