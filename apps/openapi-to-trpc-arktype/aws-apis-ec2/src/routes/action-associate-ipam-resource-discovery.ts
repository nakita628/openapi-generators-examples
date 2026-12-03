import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateIpamResourceDiscoveryRouter = t.router({
  getActionAssociateIpamResourceDiscovery: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamId: 'string',
        IpamResourceDiscoveryId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        Action: "'AssociateIpamResourceDiscovery'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateIpamResourceDiscovery: t.procedure
    .input(type({ Action: "'AssociateIpamResourceDiscovery'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
