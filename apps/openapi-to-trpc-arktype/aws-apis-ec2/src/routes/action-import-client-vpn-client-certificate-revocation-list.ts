import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionImportClientVpnClientCertificateRevocationListRouter = t.router({
  getActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        CertificateRevocationList: 'string',
        'DryRun?': 'boolean',
        Action: "'ImportClientVpnClientCertificateRevocationList'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      type({ Action: "'ImportClientVpnClientCertificateRevocationList'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
