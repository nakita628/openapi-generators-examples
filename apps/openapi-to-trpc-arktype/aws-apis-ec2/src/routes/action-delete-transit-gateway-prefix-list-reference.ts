import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPrefixListReferenceRouter = t.router({
  getActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        PrefixListId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayPrefixListReference'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(type({ Action: "'DeleteTransitGatewayPrefixListReference'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
