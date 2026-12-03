import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeClientVpnTargetNetworksRouter = t.router({
  getActionDescribeClientVpnTargetNetworks: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        'AssociationIds?': type(type(StringSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeClientVpnTargetNetworks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClientVpnTargetNetworks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeClientVpnTargetNetworks'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
