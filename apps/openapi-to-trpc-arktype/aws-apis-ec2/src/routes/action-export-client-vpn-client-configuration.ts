import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionExportClientVpnClientConfigurationRouter = t.router({
  getActionExportClientVpnClientConfiguration: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        'DryRun?': 'boolean',
        Action: "'ExportClientVpnClientConfiguration'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportClientVpnClientConfiguration: t.procedure
    .input(type({ Action: "'ExportClientVpnClientConfiguration'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
