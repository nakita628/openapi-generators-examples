import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCertificateAuthorityAuditReportRequestSchema,
  DescribeCertificateAuthorityAuditReportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportRouter = t.router({
  postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReport: t.procedure
    .input(DescribeCertificateAuthorityAuditReportRequestSchema)
    .output(DescribeCertificateAuthorityAuditReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
