import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDetachInternetGatewayRouter = t.router({
  getActionDetachInternetGateway: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InternetGatewayId: 'string',
        VpcId: 'string',
        Action: "'DetachInternetGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachInternetGateway: t.procedure
    .input(type({ Action: "'DetachInternetGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
