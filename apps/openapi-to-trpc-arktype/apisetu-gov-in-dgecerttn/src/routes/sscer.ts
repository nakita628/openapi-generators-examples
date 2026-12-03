import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const sscerRouter = t.router({
  postSscerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          CertificateType: type('string').describe('CERTIFICATE TYPE'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RROLL: type('string').describe('Roll No'),
          month: type('string').describe('MONTH'),
          year: type('string').describe('YEAR'),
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
