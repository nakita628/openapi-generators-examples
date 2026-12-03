import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CertificateLoadingRequestSchema, CertificateLoadingResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(CertificateLoadingRequestSchema))
    .output(Schema.toStandardSchemaV1(CertificateLoadingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
