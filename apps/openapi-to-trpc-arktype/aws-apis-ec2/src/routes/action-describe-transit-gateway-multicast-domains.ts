import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, TransitGatewayMulticastDomainIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTransitGatewayMulticastDomainsRouter = t.router({
  getActionDescribeTransitGatewayMulticastDomains: t.procedure
    .input(
      type({
        'TransitGatewayMulticastDomainIds?': type(
          type(TransitGatewayMulticastDomainIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeTransitGatewayMulticastDomains'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTransitGatewayMulticastDomains: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTransitGatewayMulticastDomains'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
