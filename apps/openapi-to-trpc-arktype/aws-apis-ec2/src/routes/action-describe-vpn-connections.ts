import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VpnConnectionIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpnConnectionsRouter = t.router({
  getActionDescribeVpnConnections: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'VpnConnectionId?': type(type(VpnConnectionIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVpnConnections'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpnConnections: t.procedure
    .input(type({ Action: "'DescribeVpnConnections'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
