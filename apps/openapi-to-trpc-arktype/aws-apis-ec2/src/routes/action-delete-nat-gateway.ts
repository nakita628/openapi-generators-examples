import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNatGatewayRouter = t.router({
  getActionDeleteNatGateway: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        NatGatewayId: 'string',
        Action: "'DeleteNatGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNatGateway: t.procedure
    .input(type({ Action: "'DeleteNatGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
