import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterCertificateRequestSchema,
  DeregisterCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeregisterCertificateRouter = t.router({
  postXAmzTargetDirectoryService20150416DeregisterCertificate: t.procedure
    .input(DeregisterCertificateRequestSchema)
    .output(DeregisterCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
