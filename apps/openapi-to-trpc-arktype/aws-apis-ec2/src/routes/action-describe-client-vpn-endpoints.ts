import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClientVpnEndpointIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeClientVpnEndpointsRouter = t.router({
  getActionDescribeClientVpnEndpoints: t.procedure
    .input(
      type({
        'ClientVpnEndpointId?': type(type(ClientVpnEndpointIdSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeClientVpnEndpoints'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClientVpnEndpoints: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeClientVpnEndpoints'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
