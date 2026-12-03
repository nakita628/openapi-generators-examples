import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateSslCertificateRequestSchema,
  SslCertificateRequestDetailSchema,
  SslCertificateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const sslcertificaterequestsRouter = t.router({
  getSslcertificaterequests: t.procedure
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
    .output(type(SslCertificateRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSslcertificaterequests: t.procedure.input(CreateSslCertificateRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSslcertificaterequestsId: t.procedure
    .input(
      type({
        id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The id of the certificate request.',
        ),
      }),
    )
    .output(SslCertificateRequestDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSslcertificaterequestsId: t.procedure
    .input(
      type({
        id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The id of the certificate request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
