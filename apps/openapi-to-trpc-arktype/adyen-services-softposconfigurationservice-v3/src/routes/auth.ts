import { initTRPC, TRPCError } from '@trpc/server'
import { CertificateLoadingRequestSchema, CertificateLoadingResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthCertificate: t.procedure
    .input(CertificateLoadingRequestSchema)
    .output(CertificateLoadingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
