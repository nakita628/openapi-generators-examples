import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPolicyTableRouter = t.router({
  getActionDeleteTransitGatewayPolicyTable: t.procedure
    .input(
      type({
        TransitGatewayPolicyTableId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayPolicyTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPolicyTable: t.procedure
    .input(type({ Action: "'DeleteTransitGatewayPolicyTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
