import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAcceptTransitGatewayPeeringAttachmentRouter = t.router({
  getActionAcceptTransitGatewayPeeringAttachment: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'AcceptTransitGatewayPeeringAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptTransitGatewayPeeringAttachment: t.procedure
    .input(type({ Action: "'AcceptTransitGatewayPeeringAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
