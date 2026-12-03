import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveListenerCertificatesRouter = t.router({
  getActionRemoveListenerCertificates: t.procedure
    .input(
      type({
        ListenerArn: 'string',
        Certificates: type(CertificateSchema).array(),
        Action: "'RemoveListenerCertificates'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveListenerCertificates: t.procedure
    .input(type({ Action: "'RemoveListenerCertificates'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
