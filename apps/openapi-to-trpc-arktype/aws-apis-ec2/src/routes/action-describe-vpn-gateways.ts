import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VpnGatewayIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpnGatewaysRouter = t.router({
  getActionDescribeVpnGateways: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'VpnGatewayId?': type(type(VpnGatewayIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVpnGateways'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpnGateways: t.procedure
    .input(type({ Action: "'DescribeVpnGateways'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
