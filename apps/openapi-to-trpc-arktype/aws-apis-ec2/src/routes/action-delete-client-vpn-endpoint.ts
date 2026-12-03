import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteClientVpnEndpointRouter = t.router({
  getActionDeleteClientVpnEndpoint: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteClientVpnEndpoint'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClientVpnEndpoint: t.procedure
    .input(type({ Action: "'DeleteClientVpnEndpoint'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
