import { t, type UnwrapSchema } from 'elysia'
import { SslCertificateRequestSchema } from '../../components/schemas'

export const SslcertificaterequestsModel = {
  GetSslCertificateRequestsQuery: t.Object({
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
  GetSslCertificateRequestsResponse200: t.Array(SslCertificateRequestSchema),
  GetSslCertificateRequestParams: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The id of the certificate request.',
    }),
  }),
  VerifySslCertificateRequestDomainValidationsParams: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The id of the certificate request.',
    }),
  }),
} as const

export type SslcertificaterequestsModel = {
  [k in keyof typeof SslcertificaterequestsModel]: UnwrapSchema<
    (typeof SslcertificaterequestsModel)[k]
  >
}
