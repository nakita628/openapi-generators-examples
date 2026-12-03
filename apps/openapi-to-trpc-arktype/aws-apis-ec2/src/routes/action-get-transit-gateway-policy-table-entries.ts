import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTransitGatewayPolicyTableEntriesRouter = t.router({
  getActionGetTransitGatewayPolicyTableEntries: t.procedure
    .input(
      type({
        TransitGatewayPolicyTableId: 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'GetTransitGatewayPolicyTableEntries'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTransitGatewayPolicyTableEntries: t.procedure
    .input(type({ Action: "'GetTransitGatewayPolicyTableEntries'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
