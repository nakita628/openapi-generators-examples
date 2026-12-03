import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VpcEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAcceptVpcEndpointConnectionsRouter = t.router({
  getActionAcceptVpcEndpointConnections: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ServiceId: 'string',
        VpcEndpointId: type(type(VpcEndpointIdSchema).and('unknown')).array(),
        Action: "'AcceptVpcEndpointConnections'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptVpcEndpointConnections: t.procedure
    .input(type({ Action: "'AcceptVpcEndpointConnections'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
