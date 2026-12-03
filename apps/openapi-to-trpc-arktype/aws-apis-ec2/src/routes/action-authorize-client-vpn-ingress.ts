import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAuthorizeClientVpnIngressRouter = t.router({
  getActionAuthorizeClientVpnIngress: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        TargetNetworkCidr: 'string',
        'AccessGroupId?': 'string',
        'AuthorizeAllGroups?': 'boolean',
        'Description?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'AuthorizeClientVpnIngress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeClientVpnIngress: t.procedure
    .input(type({ Action: "'AuthorizeClientVpnIngress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
