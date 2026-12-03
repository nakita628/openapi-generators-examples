import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
  SslCertificateSchema,
} from '../components'

const t = initTRPC.create()

export const sslcertificatesRouter = t.router({
  getSslcertificates: t.procedure
    .input(
      type({
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to skip in the resultset.',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      }),
    )
    .output(type(SslCertificateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1Fingerprint: t.procedure
    .input(
      type({
        sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
        sha1Fingerprint: 'string',
      }),
    )
    .output(SslCertificateDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSslcertificatesSha1FingerprintDownload: t.procedure
    .input(
      type({
        sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
        file_format: SslCertificateFileFormatSchema,
        password: type('string').describe(
          'The password used to protect the certificate file.<br />',
        ),
        sha1Fingerprint: 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
