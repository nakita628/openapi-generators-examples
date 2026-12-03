import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayConnectPeerRouter = t.router({
  getActionDeleteTransitGatewayConnectPeer: t.procedure
    .input(
      type({
        TransitGatewayConnectPeerId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayConnectPeer'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayConnectPeer: t.procedure
    .input(type({ Action: "'DeleteTransitGatewayConnectPeer'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
