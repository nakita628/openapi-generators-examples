import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionAddListenerCertificatesRouter = t.router({
  getActionAddListenerCertificates: t.procedure
    .input(
      type({
        ListenerArn: 'string',
        Certificates: type(CertificateSchema).array(),
        Action: "'AddListenerCertificates'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddListenerCertificates: t.procedure
    .input(type({ Action: "'AddListenerCertificates'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
