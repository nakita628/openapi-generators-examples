import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const hscerRouter = t.router({
  postHscerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          CUID: type('string').describe('Candidate ID'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          IDXN: type('string').describe('Index Number'),
          UID: type('string').describe('Aadhaar number'),
          YOE: type('string').describe('Year Of Examination -YYYY'),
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
