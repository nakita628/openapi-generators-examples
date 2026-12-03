import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteTableVpcAssociationRouter = t.router({
  getActionCreateLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      type({
        LocalGatewayRouteTableId: 'string',
        VpcId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateLocalGatewayRouteTableVpcAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      type({ Action: "'CreateLocalGatewayRouteTableVpcAssociation'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
