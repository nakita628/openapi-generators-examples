import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetIpAddressTypeRouter = t.router({
  getActionSetIpAddressType: t.procedure
    .input(
      type({
        LoadBalancerArn: 'string',
        IpAddressType: "'ipv4' | 'dualstack'",
        Action: "'SetIpAddressType'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIpAddressType: t.procedure
    .input(type({ Action: "'SetIpAddressType'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
