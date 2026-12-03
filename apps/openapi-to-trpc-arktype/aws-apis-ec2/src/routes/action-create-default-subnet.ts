import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateDefaultSubnetRouter = t.router({
  getActionCreateDefaultSubnet: t.procedure
    .input(
      type({
        AvailabilityZone: 'string',
        'DryRun?': 'boolean',
        'Ipv6Native?': 'boolean',
        Action: "'CreateDefaultSubnet'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDefaultSubnet: t.procedure
    .input(type({ Action: "'CreateDefaultSubnet'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
