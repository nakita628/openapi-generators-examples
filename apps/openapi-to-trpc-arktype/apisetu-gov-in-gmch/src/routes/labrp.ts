import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const labrpRouter = t.router({
  postLabrpCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          reportdate: type('string').describe('Report Date in DDMMYYYY format'),
          uhid: type('string').describe('UHID/Health ID'),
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
