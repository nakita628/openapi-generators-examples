import { initTRPC, TRPCError } from '@trpc/server'
import { GetCertificateRequestSchema, GetCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerGetCertificateRouter = t.router({
  postXAmzTargetCertificateManagerGetCertificate: t.procedure
    .input(GetCertificateRequestSchema)
    .output(GetCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
