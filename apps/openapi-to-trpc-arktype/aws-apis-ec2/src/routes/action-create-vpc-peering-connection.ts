import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcPeeringConnectionRouter = t.router({
  getActionCreateVpcPeeringConnection: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'PeerOwnerId?': 'string',
        'PeerVpcId?': 'string',
        VpcId: 'string',
        'PeerRegion?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateVpcPeeringConnection'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcPeeringConnection: t.procedure
    .input(type({ Action: "'CreateVpcPeeringConnection'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
