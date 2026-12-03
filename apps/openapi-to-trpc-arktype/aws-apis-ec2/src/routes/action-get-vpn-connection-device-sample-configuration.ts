import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetVpnConnectionDeviceSampleConfigurationRouter = t.router({
  getActionGetVpnConnectionDeviceSampleConfiguration: t.procedure
    .input(
      type({
        VpnConnectionId: 'string',
        VpnConnectionDeviceTypeId: 'string',
        'InternetKeyExchangeVersion?': 'string',
        'DryRun?': 'boolean',
        Action: "'GetVpnConnectionDeviceSampleConfiguration'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnConnectionDeviceSampleConfiguration: t.procedure
    .input(type({ Action: "'GetVpnConnectionDeviceSampleConfiguration'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
