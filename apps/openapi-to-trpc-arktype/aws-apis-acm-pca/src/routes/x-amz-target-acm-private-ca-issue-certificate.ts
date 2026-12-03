import { initTRPC, TRPCError } from '@trpc/server'
import { IssueCertificateRequestSchema, IssueCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAIssueCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAIssueCertificate: t.procedure
    .input(IssueCertificateRequestSchema)
    .output(IssueCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
