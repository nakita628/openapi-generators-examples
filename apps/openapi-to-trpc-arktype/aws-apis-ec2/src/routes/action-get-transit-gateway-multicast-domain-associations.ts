import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTransitGatewayMulticastDomainAssociationsRouter = t.router({
  getActionGetTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      type({
        TransitGatewayMulticastDomainId: 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'GetTransitGatewayMulticastDomainAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetTransitGatewayMulticastDomainAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
