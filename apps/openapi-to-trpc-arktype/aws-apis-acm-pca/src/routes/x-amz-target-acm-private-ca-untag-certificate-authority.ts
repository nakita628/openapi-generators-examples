import { initTRPC, TRPCError } from '@trpc/server'
import { UntagCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAUntagCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCAUntagCertificateAuthority: t.procedure
    .input(UntagCertificateAuthorityRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
