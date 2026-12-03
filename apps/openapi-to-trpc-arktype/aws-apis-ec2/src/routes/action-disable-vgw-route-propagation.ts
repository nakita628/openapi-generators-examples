import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableVgwRoutePropagationRouter = t.router({
  getActionDisableVgwRoutePropagation: t.procedure
    .input(
      type({
        GatewayId: 'string',
        RouteTableId: 'string',
        'DryRun?': 'boolean',
        Action: "'DisableVgwRoutePropagation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVgwRoutePropagation: t.procedure
    .input(type({ Action: "'DisableVgwRoutePropagation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
