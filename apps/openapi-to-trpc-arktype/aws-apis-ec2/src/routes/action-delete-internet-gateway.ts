import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteInternetGatewayRouter = t.router({
  getActionDeleteInternetGateway: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InternetGatewayId: 'string',
        Action: "'DeleteInternetGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInternetGateway: t.procedure
    .input(type({ Action: "'DeleteInternetGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
