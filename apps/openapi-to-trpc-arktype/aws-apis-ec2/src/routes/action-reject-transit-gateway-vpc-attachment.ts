import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRejectTransitGatewayVpcAttachmentRouter = t.router({
  getActionRejectTransitGatewayVpcAttachment: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'RejectTransitGatewayVpcAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayVpcAttachment: t.procedure
    .input(type({ Action: "'RejectTransitGatewayVpcAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
