import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter = t.router({
  getActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      type({
        LocalGatewayRouteTableId: 'string',
        LocalGatewayVirtualInterfaceGroupId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      type({
        Action: "'CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
