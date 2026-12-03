import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter = t.router({
  getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      type({
        LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      type({
        Action: "'DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
