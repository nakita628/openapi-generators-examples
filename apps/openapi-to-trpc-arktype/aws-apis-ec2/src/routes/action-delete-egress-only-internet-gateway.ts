import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteEgressOnlyInternetGatewayRouter = t.router({
  getActionDeleteEgressOnlyInternetGateway: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        EgressOnlyInternetGatewayId: 'string',
        Action: "'DeleteEgressOnlyInternetGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEgressOnlyInternetGateway: t.procedure
    .input(type({ Action: "'DeleteEgressOnlyInternetGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
