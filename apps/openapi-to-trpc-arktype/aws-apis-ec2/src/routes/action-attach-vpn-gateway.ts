import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAttachVpnGatewayRouter = t.router({
  getActionAttachVpnGateway: t.procedure
    .input(
      type({
        VpcId: 'string',
        VpnGatewayId: 'string',
        'DryRun?': 'boolean',
        Action: "'AttachVpnGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVpnGateway: t.procedure
    .input(type({ Action: "'AttachVpnGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
