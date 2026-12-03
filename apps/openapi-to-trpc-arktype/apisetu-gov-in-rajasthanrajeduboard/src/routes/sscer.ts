import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const sscerRouter = t.router({
  postSscerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          CNAME: type('string').describe('Candidate Name'),
          ROLL: type('string').describe('ROLL Number'),
          YEAR: type('string').describe('YEAR'),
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
