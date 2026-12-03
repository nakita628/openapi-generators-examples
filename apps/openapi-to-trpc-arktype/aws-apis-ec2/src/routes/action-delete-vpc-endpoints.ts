import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VpcEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointsRouter = t.router({
  getActionDeleteVpcEndpoints: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcEndpointId: type(type(VpcEndpointIdSchema).and('unknown')).array(),
        Action: "'DeleteVpcEndpoints'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpoints: t.procedure
    .input(type({ Action: "'DeleteVpcEndpoints'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
