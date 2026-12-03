import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const cemstRouter = t.router({
  postCemstCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          UID: type('string').describe('Aadhaar number'),
          rollno: type('string').describe('Roll No'),
          year: type('string').describe('Year'),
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
