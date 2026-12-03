import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayMulticastDomainRouter = t.router({
  getActionDeleteTransitGatewayMulticastDomain: t.procedure
    .input(
      type({
        TransitGatewayMulticastDomainId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayMulticastDomain'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayMulticastDomain: t.procedure
    .input(type({ Action: "'DeleteTransitGatewayMulticastDomain'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
