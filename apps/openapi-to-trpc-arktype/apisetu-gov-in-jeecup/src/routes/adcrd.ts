import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const adcrdRouter = t.router({
  postAdcrdCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          ApplicationNo: type('string').describe('ApplicationNo'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          ExamYear: type('string').describe('Year of Examination'),
          FullName: type('string').describe('Full name'),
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
