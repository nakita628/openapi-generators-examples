import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRejectTransitGatewayPeeringAttachmentRouter = t.router({
  getActionRejectTransitGatewayPeeringAttachment: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'RejectTransitGatewayPeeringAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayPeeringAttachment: t.procedure
    .input(type({ Action: "'RejectTransitGatewayPeeringAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
