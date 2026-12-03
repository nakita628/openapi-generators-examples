import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableVpcAssociationRouter = t.router({
  getActionDeleteLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      type({
        LocalGatewayRouteTableVpcAssociationId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteLocalGatewayRouteTableVpcAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      type({ Action: "'DeleteLocalGatewayRouteTableVpcAssociation'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
