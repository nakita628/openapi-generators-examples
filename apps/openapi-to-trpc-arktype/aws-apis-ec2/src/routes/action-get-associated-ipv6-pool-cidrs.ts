import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetAssociatedIpv6PoolCidrsRouter = t.router({
  getActionGetAssociatedIpv6PoolCidrs: t.procedure
    .input(
      type({
        PoolId: 'string',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'DryRun?': 'boolean',
        Action: "'GetAssociatedIpv6PoolCidrs'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAssociatedIpv6PoolCidrs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetAssociatedIpv6PoolCidrs'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
