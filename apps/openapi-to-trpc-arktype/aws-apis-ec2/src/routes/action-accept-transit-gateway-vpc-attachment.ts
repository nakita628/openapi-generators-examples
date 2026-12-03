import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAcceptTransitGatewayVpcAttachmentRouter = t.router({
  getActionAcceptTransitGatewayVpcAttachment: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'AcceptTransitGatewayVpcAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptTransitGatewayVpcAttachment: t.procedure
    .input(type({ Action: "'AcceptTransitGatewayVpcAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
