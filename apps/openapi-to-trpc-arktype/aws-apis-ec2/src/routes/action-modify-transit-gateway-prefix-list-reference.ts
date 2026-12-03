import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyTransitGatewayPrefixListReferenceRouter = t.router({
  getActionModifyTransitGatewayPrefixListReference: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        PrefixListId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'Blackhole?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'ModifyTransitGatewayPrefixListReference'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTransitGatewayPrefixListReference: t.procedure
    .input(type({ Action: "'ModifyTransitGatewayPrefixListReference'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
