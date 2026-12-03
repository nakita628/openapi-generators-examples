import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const micerRouter = t.router({
  postMicerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          APPNO: type('string').describe('Application No'),
          Date_Of_Birth: type('string').describe('Date Of Birth'),
          ENROLNO: type('string').describe('Enrollment No'),
          ROLLNO: type('string').describe('Roll No'),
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
