import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const rmcerRouter = t.router({
  postRmcerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          DateofEvent: type('string').describe('Date of Marriage'),
          RegisNumber: type('string').describe('Registration No.'),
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
