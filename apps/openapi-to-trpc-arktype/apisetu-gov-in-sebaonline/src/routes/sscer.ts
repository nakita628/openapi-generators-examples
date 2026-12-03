import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const sscerRouter = t.router({
  postSscerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          Cent: type('string').describe('Roll'),
          MName: type('string').describe('Mother Name'),
          Name: type('string').describe('Name'),
          RROLL: type('string').describe('No.'),
          YEAR: type('string').describe('Year'),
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
