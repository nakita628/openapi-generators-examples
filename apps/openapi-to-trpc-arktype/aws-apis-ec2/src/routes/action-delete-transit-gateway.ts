import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouter = t.router({
  getActionDeleteTransitGateway: t.procedure
    .input(
      type({
        TransitGatewayId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGateway: t.procedure
    .input(type({ Action: "'DeleteTransitGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
