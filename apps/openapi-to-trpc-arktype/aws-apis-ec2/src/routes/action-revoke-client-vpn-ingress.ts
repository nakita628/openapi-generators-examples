import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRevokeClientVpnIngressRouter = t.router({
  getActionRevokeClientVpnIngress: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        TargetNetworkCidr: 'string',
        'AccessGroupId?': 'string',
        'RevokeAllGroups?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'RevokeClientVpnIngress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeClientVpnIngress: t.procedure
    .input(type({ Action: "'RevokeClientVpnIngress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
