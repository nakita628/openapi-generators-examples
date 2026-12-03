import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReleaseIpamPoolAllocationRouter = t.router({
  getActionReleaseIpamPoolAllocation: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamPoolId: 'string',
        Cidr: 'string',
        IpamPoolAllocationId: 'string',
        Action: "'ReleaseIpamPoolAllocation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseIpamPoolAllocation: t.procedure
    .input(type({ Action: "'ReleaseIpamPoolAllocation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
