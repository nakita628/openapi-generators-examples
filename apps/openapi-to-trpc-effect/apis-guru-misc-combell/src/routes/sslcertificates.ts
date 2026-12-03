import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
  SslCertificateSchema,
} from '../components'

const t = initTRPC.create()

export const sslcertificatesRouter = t.router({
  getSslcertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of items to skip in the resultset.',
            }),
          ),
          take: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SslCertificateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1Fingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sha1_fingerprint: Schema.String.annotate({
            description: 'The SHA-1 fingerprint of the certificate.',
          }),
          sha1Fingerprint: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertificateDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1FingerprintDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sha1_fingerprint: Schema.String.annotate({
            description: 'The SHA-1 fingerprint of the certificate.',
          }),
          file_format: SslCertificateFileFormatSchema,
          password: Schema.String.annotate({
            description: 'The password used to protect the certificate file.<br />',
          }),
          sha1Fingerprint: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
