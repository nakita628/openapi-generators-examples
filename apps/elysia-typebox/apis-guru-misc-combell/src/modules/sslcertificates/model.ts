import { t, type UnwrapSchema } from 'elysia'
import { SslCertificateSchema } from '../../components/schemas'

export const SslcertificatesModel = {
  GetSslCertificatesQuery: t.Object({
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to skip in the resultset.',
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      }),
    ),
  }),
  GetSslCertificatesResponse200: t.Array(SslCertificateSchema),
  GetSslCertificateParams: t.Object({ sha1Fingerprint: t.String() }),
  GetSslCertificateQuery: t.Object({
    sha1_fingerprint: t.String({ description: 'The SHA-1 fingerprint of the certificate.' }),
  }),
  DownloadCertificateParams: t.Object({ sha1Fingerprint: t.String() }),
  DownloadCertificateQuery: t.Object({
    sha1_fingerprint: t.String({ description: 'The SHA-1 fingerprint of the certificate.' }),
    file_format: t.Literal('pfx', {
      description:
        'The file format of the returned file stream:\r\n<ul><li>PFX: Also known as PKCS #12, is a single, password protected certificate archive that contains the entire certificate chain plus the matching private key.</li></ul>',
    }),
    password: t.String({ description: 'The password used to protect the certificate file.<br />' }),
  }),
  DownloadCertificateResponse200: t.File(),
} as const

export type SslcertificatesModel = {
  [k in keyof typeof SslcertificatesModel]: UnwrapSchema<(typeof SslcertificatesModel)[k]>
}
