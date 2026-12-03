import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTransitGatewayPrefixListReferencesRouter = t.router({
  getActionGetTransitGatewayPrefixListReferences: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'GetTransitGatewayPrefixListReferences'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTransitGatewayPrefixListReferences: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetTransitGatewayPrefixListReferences'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
