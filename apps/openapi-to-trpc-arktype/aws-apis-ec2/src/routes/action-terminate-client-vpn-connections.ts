import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionTerminateClientVpnConnectionsRouter = t.router({
  getActionTerminateClientVpnConnections: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        'ConnectionId?': 'string',
        'Username?': 'string',
        'DryRun?': 'boolean',
        Action: "'TerminateClientVpnConnections'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateClientVpnConnections: t.procedure
    .input(type({ Action: "'TerminateClientVpnConnections'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
