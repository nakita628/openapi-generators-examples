import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCarrierGatewayRouter = t.router({
  getActionDeleteCarrierGateway: t.procedure
    .input(
      type({
        CarrierGatewayId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteCarrierGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCarrierGateway: t.procedure
    .input(type({ Action: "'DeleteCarrierGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
