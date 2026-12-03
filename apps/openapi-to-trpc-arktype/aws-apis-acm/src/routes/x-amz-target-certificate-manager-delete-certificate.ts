import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerDeleteCertificateRouter = t.router({
  postXAmzTargetCertificateManagerDeleteCertificate: t.procedure
    .input(DeleteCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
