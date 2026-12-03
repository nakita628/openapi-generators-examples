import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerAddTagsToCertificateRouter = t.router({
  postXAmzTargetCertificateManagerAddTagsToCertificate: t.procedure
    .input(AddTagsToCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
