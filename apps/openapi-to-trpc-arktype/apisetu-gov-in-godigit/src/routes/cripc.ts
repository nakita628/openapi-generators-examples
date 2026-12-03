import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const cripcRouter = t.router({
  postCripcCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          DocumentNumber: type('string').describe('Enter Value'),
          FullName: type('string').describe('Full name'),
          GENDER: type('string').describe('Gender - M for male, F for female and O for other'),
          PolicyNumber: type('string').describe('PolicyNumber'),
          SearchDocument: type('string').describe('Select Any one form the list'),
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
