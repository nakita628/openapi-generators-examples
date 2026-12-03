import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateTransitGatewayPrefixListReferenceRouter = t.router({
  getActionCreateTransitGatewayPrefixListReference: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        PrefixListId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'Blackhole?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayPrefixListReference'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayPrefixListReference: t.procedure
    .input(type({ Action: "'CreateTransitGatewayPrefixListReference'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
