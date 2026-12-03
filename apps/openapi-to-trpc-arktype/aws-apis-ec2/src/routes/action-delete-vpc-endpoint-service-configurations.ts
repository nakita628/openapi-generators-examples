import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VpcEndpointServiceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointServiceConfigurationsRouter = t.router({
  getActionDeleteVpcEndpointServiceConfigurations: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ServiceId: type(type(VpcEndpointServiceIdSchema).and('unknown')).array(),
        Action: "'DeleteVpcEndpointServiceConfigurations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpointServiceConfigurations: t.procedure
    .input(type({ Action: "'DeleteVpcEndpointServiceConfigurations'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
