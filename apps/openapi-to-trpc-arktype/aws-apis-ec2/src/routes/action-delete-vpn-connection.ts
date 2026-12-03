import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVpnConnectionRouter = t.router({
  getActionDeleteVpnConnection: t.procedure
    .input(
      type({
        VpnConnectionId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteVpnConnection'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnConnection: t.procedure
    .input(type({ Action: "'DeleteVpnConnection'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
