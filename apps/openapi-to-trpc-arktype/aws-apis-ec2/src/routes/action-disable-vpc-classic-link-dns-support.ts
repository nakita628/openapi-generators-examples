import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableVpcClassicLinkDnsSupportRouter = t.router({
  getActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(
      type({
        'VpcId?': 'string',
        Action: "'DisableVpcClassicLinkDnsSupport'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(type({ Action: "'DisableVpcClassicLinkDnsSupport'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
