import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableVpcClassicLinkDnsSupportRouter = t.router({
  getActionEnableVpcClassicLinkDnsSupport: t.procedure
    .input(
      type({
        'VpcId?': 'string',
        Action: "'EnableVpcClassicLinkDnsSupport'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVpcClassicLinkDnsSupport: t.procedure
    .input(type({ Action: "'EnableVpcClassicLinkDnsSupport'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
