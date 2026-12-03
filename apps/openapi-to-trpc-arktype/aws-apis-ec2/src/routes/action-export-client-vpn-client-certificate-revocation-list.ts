import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionExportClientVpnClientCertificateRevocationListRouter = t.router({
  getActionExportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        'DryRun?': 'boolean',
        Action: "'ExportClientVpnClientCertificateRevocationList'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      type({ Action: "'ExportClientVpnClientCertificateRevocationList'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
