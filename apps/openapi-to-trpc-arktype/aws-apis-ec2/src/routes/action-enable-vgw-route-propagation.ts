import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableVgwRoutePropagationRouter = t.router({
  getActionEnableVgwRoutePropagation: t.procedure
    .input(
      type({
        GatewayId: 'string',
        RouteTableId: 'string',
        'DryRun?': 'boolean',
        Action: "'EnableVgwRoutePropagation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVgwRoutePropagation: t.procedure
    .input(type({ Action: "'EnableVgwRoutePropagation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
