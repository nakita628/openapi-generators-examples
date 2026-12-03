import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SslCertificatesCertificateInformationSchema } from '../components'

const t = initTRPC.create()

export const sslRouter = t.router({
  getSslCertificates: t.procedure
    .output(type(SslCertificatesCertificateInformationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
