import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDetachVpnGatewayRouter = t.router({
  getActionDetachVpnGateway: t.procedure
    .input(
      type({
        VpcId: 'string',
        VpnGatewayId: 'string',
        'DryRun?': 'boolean',
        Action: "'DetachVpnGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVpnGateway: t.procedure
    .input(type({ Action: "'DetachVpnGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
