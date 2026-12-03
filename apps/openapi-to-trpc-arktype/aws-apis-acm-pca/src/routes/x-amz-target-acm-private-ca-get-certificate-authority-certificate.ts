import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCertificateAuthorityCertificateRequestSchema,
  GetCertificateAuthorityCertificateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAGetCertificateAuthorityCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificate: t.procedure
    .input(GetCertificateAuthorityCertificateRequestSchema)
    .output(GetCertificateAuthorityCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
