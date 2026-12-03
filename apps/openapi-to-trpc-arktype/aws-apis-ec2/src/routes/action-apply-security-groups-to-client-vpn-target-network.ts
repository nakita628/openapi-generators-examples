import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionApplySecurityGroupsToClientVpnTargetNetworkRouter = t.router({
  getActionApplySecurityGroupsToClientVpnTargetNetwork: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        VpcId: 'string',
        SecurityGroupId: type(type(SecurityGroupIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'ApplySecurityGroupsToClientVpnTargetNetwork'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplySecurityGroupsToClientVpnTargetNetwork: t.procedure
    .input(
      type({ Action: "'ApplySecurityGroupsToClientVpnTargetNetwork'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
