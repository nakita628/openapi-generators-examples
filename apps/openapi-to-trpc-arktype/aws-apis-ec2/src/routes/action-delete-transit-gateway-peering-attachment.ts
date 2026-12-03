import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPeeringAttachmentRouter = t.router({
  getActionDeleteTransitGatewayPeeringAttachment: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayPeeringAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPeeringAttachment: t.procedure
    .input(type({ Action: "'DeleteTransitGatewayPeeringAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
