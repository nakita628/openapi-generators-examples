import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAttachInternetGatewayRouter = t.router({
  getActionAttachInternetGateway: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InternetGatewayId: 'string',
        VpcId: 'string',
        Action: "'AttachInternetGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachInternetGateway: t.procedure
    .input(type({ Action: "'AttachInternetGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
