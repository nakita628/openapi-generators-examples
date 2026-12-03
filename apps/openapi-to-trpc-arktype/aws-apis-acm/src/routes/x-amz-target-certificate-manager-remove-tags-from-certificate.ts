import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveTagsFromCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerRemoveTagsFromCertificateRouter = t.router({
  postXAmzTargetCertificateManagerRemoveTagsFromCertificate: t.procedure
    .input(RemoveTagsFromCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
