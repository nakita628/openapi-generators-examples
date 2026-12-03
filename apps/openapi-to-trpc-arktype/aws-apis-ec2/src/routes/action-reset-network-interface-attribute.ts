import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionResetNetworkInterfaceAttributeRouter = t.router({
  getActionResetNetworkInterfaceAttribute: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        NetworkInterfaceId: 'string',
        'SourceDestCheck?': 'string',
        Action: "'ResetNetworkInterfaceAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetNetworkInterfaceAttribute: t.procedure
    .input(type({ Action: "'ResetNetworkInterfaceAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
