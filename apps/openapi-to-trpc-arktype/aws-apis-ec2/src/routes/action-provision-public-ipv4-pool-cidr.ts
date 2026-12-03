import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionProvisionPublicIpv4PoolCidrRouter = t.router({
  getActionProvisionPublicIpv4PoolCidr: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamPoolId: 'string',
        PoolId: 'string',
        NetmaskLength: 'number.integer',
        Action: "'ProvisionPublicIpv4PoolCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionPublicIpv4PoolCidr: t.procedure
    .input(type({ Action: "'ProvisionPublicIpv4PoolCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
