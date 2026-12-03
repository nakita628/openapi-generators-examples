import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const btcerRouter = t.router({
  postBtcerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          Cert_Type: type('string').describe('Type of Certificate'),
          DateofEvent: type('string').describe('Date of Birth'),
          RegisNumber: type('string').describe('Registration Number'),
          Year: type('string').describe('Year of Registration'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
