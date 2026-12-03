import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateIpamResourceDiscoveryRouter = t.router({
  getActionDisassociateIpamResourceDiscovery: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamResourceDiscoveryAssociationId: 'string',
        Action: "'DisassociateIpamResourceDiscovery'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateIpamResourceDiscovery: t.procedure
    .input(type({ Action: "'DisassociateIpamResourceDiscovery'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
