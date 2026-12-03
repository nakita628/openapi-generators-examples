import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const drvlcRouter = t.router({
  postDrvlcCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          UID: type('string').describe('Aadhaar number'),
          dlno: type('string').describe('Driving License No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
