import { initTRPC, TRPCError } from '@trpc/server'
import { RevokeCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCARevokeCertificateRouter = t.router({
  postXAmzTargetACMPrivateCARevokeCertificate: t.procedure
    .input(RevokeCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
