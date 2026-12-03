import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNetworkInterfaceRouter = t.router({
  getActionDeleteNetworkInterface: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        NetworkInterfaceId: 'string',
        Action: "'DeleteNetworkInterface'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInterface: t.procedure
    .input(type({ Action: "'DeleteNetworkInterface'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
